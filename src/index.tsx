import {
	ActionPanel,
	Action,
	Form,
	showToast,
	Toast,
	open,
  } from '@raycast/api';
  import { useState } from 'react';
  import { exec } from 'child_process';
  import { promisify } from 'util';
  import * as fs from 'fs';
  import * as path from 'path';
  import * as os from 'os';
  
  const execAsync = promisify(exec);
  
  interface ExtensionInfo {
	publisher: string;
	extensionName: string;
	version: string;
  }
  
  export default function Command() {
	const [urlInput, setUrlInput] = useState<string>('');
	const [versionInput, setVersionInput] = useState<string>('');
	const [extractedInfo, setExtractedInfo] = useState<ExtensionInfo | null>(
	  null
	);
	  const [vsixUrl, setVsixUrl] = useState<string | null>(null);
  const [isInstalling, setIsInstalling] = useState<boolean>(false);

  async function downloadVsixFile(url: string, filename: string): Promise<string> {
    const tempDir = os.tmpdir();
    const filePath = path.join(tempDir, filename);
    
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Failed to download VSIX file: ${response.statusText}`);
    }
    
    const buffer = await response.arrayBuffer();
    fs.writeFileSync(filePath, Buffer.from(buffer));
    
    return filePath;
  }

  async function installExtension(info: ExtensionInfo, vsixUrl: string) {
    setIsInstalling(true);
    
    try {
      await showToast({
        title: 'Downloading extension...',
        style: Toast.Style.Animated,
      });

      const filename = `${info.publisher}.${info.extensionName}-${info.version}.vsix`;
      const filePath = await downloadVsixFile(vsixUrl, filename);

      await showToast({
        title: 'Installing extension...',
        style: Toast.Style.Animated,
      });

      // Try both 'code' and 'cursor' commands
      const commands = ['code', 'cursor'];
      let installSuccess = false;
      let lastError = '';

      for (const command of commands) {
        try {
          await execAsync(`${command} --install-extension "${filePath}"`);
          installSuccess = true;
          await showToast({
            title: 'Extension installed successfully!',
            message: `Installed using ${command}`,
            style: Toast.Style.Success,
          });
          break;
        } catch (error: any) {
          lastError = error.message;
          continue;
        }
      }

      if (!installSuccess) {
        throw new Error(`Failed to install extension. Last error: ${lastError}`);
      }

      // Clean up the downloaded file
      try {
        fs.unlinkSync(filePath);
      } catch (cleanupError) {
        // Ignore cleanup errors
      }

    } catch (error: any) {
      await showToast({
        title: 'Installation failed',
        message: error.message,
        style: Toast.Style.Failure,
      });
    } finally {
      setIsInstalling(false);
    }
  }

		async function extractExtensionInfo(marketplaceUrl: string, version: string): Promise<{ info: ExtensionInfo; vsixUrl: string }> {
		// Extract itemName from URL
		const urlParams = new URLSearchParams(marketplaceUrl.split('?')[1]);
		const itemName = urlParams.get('itemName');

		if (!itemName) {
		  throw new Error(
			'Invalid VS Marketplace URL. Could not find itemName.'
		  );
		}

		const parts = itemName.split('.');
		if (parts.length < 2) {
		  throw new Error(
			'Invalid itemName format. Expected format: publisher.extension-name'
		  );
		}

		const publisher = parts[0];
		const extensionName = parts.slice(1).join('.');

		const info: ExtensionInfo = {
		  publisher,
		  extensionName,
		  version: version, // Use the provided version directly
		};

		// Format into VSIX download link
		const vsixUrl = `https://marketplace.visualstudio.com/_apis/public/gallery/publishers/${publisher}/vsextensions/${extensionName}/${version}/vspackage`;

		return { info, vsixUrl };
	}

	async function handleSubmit(values: { url: string; version: string }) {
	  const marketplaceUrl = values.url.trim();
	  const version = values.version.trim();

	  if (!marketplaceUrl || !version) {
		showToast(Toast.Style.Failure, 'Please fill in both fields.');
		return;
	  }

	  if (isInstalling) {
		return; // Prevent double submission
	  }

	  try {
		const { info, vsixUrl } = await extractExtensionInfo(marketplaceUrl, version);
		setExtractedInfo(info);
		setVsixUrl(vsixUrl);

		// Directly install the extension
		await installExtension(info, vsixUrl);
	  } catch (error: any) {
		await showToast(Toast.Style.Failure, 'Error', error.message);
		setExtractedInfo(null);
		setVsixUrl(null);
	  }
	}

	async function handleGenerateInfoOnly(values: { url: string; version: string }) {
	  const marketplaceUrl = values.url.trim();
	  const version = values.version.trim();

	  if (!marketplaceUrl || !version) {
		showToast(Toast.Style.Failure, 'Please fill in both fields.');
		return;
	  }

	  await showToast({
		title: 'Processing URL and version...',
		style: Toast.Style.Animated,
	  });

	  try {
		const { info, vsixUrl } = await extractExtensionInfo(marketplaceUrl, version);
		setExtractedInfo(info);
		setVsixUrl(vsixUrl);

		await showToast(Toast.Style.Success, 'Successfully generated extension info!');
	  } catch (error: any) {
		await showToast(Toast.Style.Failure, 'Error', error.message);
		setExtractedInfo(null);
		setVsixUrl(null);
	  }
	}
  
	return (
	  <Form
		actions={
		  <ActionPanel>
			<Action.SubmitForm
			  title={isInstalling ? "Installing..." : "Install Extension"}
			  onSubmit={handleSubmit}
			  icon={isInstalling ? "🔄" : "⬇️"}
			/>
			<Action.SubmitForm
			  title="Generate Info Only"
			  onSubmit={handleGenerateInfoOnly}
			  icon="🔗"
			  shortcut={{ modifiers: ["cmd"], key: "g" }}
			/>
			{vsixUrl && extractedInfo && (
			  <>
				<Action.OpenInBrowser
				  title="Open VSIX Download Link"
				  url={vsixUrl}
				  shortcut={{ modifiers: ["cmd"], key: "o" }}
				/>
				<Action
				  title="Show Manual Install Command"
				  onAction={() =>
					showToast(
					  Toast.Style.Success,
					  'Manual Install Command (requires downloaded .vsix)',
					  `code --install-extension ${extractedInfo?.publisher}.${extractedInfo?.extensionName}-${extractedInfo?.version}.vsix`
					)
				  }
				  shortcut={{ modifiers: ["cmd"], key: "m" }}
				/>
			  </>
			)}
		  </ActionPanel>
		}
	  >
		<Form.TextField
		  id="url"
		  title="Marketplace URL"
		  placeholder="e.g., https://marketplace.visualstudio.com/items?itemName=dejmedus.tailwind-sorter"
		  value={urlInput}
		  onChange={setUrlInput}
		/>
		<Form.TextField
		  id="version"
		  title="Extension Version"
		  placeholder="e.g., 0.1.39"
		  value={versionInput}
		  onChange={setVersionInput}
		/>
		{extractedInfo && (
		  <>
			<Form.Description
			  title="Extracted Info"
			  text={`Publisher: ${extractedInfo.publisher}\nExtension: ${extractedInfo.extensionName}\nVersion: ${extractedInfo.version}`}
			/>
			<Form.Description
			  title="Generated VSIX URL"
			  text={vsixUrl || 'N/A'}
			/>
			{isInstalling && (
			  <Form.Description
				title="Status"
				text="🔄 Installing extension... Please wait."
			  />
			)}
			{!isInstalling && (
			  <Form.Description
				title="Ready to Install"
				text="✅ Press Enter to install directly, or use Cmd+G to generate info only."
			  />
			)}
		  </>
		)}
	  </Form>
	);
  }