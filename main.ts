import {
  App,
  Modal,
  Notice,
  Plugin,
  PluginSettingTab,
  Setting,
  TFile,
  normalizePath,
  requestUrl,
} from "obsidian";

const LOGO_DATA_URI = "data:image/jpeg;base64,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";

const APPLE_ICON_PATH =
  "M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.96 6.32c.67-.81 1.12-1.94 1-3.07-.96.04-2.13.64-2.82 1.45-.61.7-.14 1.85-1.01 2.96 1.07.08 2.16-.54 2.83-1.34z";

const PLAY_ICON_PATH =
  "M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 0 1-.61-.92V2.734a1 1 0 0 1 .609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.198l2.807 1.626a1 1 0 0 1 0 1.73l-2.808 1.626L15.206 12l2.492-2.491zM5.864 2.658L16.8 8.99l-2.302 2.302-8.634-8.634z";

const APP_STORE_URL = "https://apps.apple.com/app/audio-transcript/id6757190479";
const PLAY_STORE_URL = "https://play.google.com/store/apps/details?id=com.valerikluger.audiotranscript";

interface AudioTranscriptSettings {
  baseUrl: string;
  email: string;
  token: string;
  notesFolder: string;
  audioFolder: string;
  includeStudioAudio: boolean;
  includeSummary: boolean;
  overwriteExisting: boolean;
}

const DEFAULT_SETTINGS: AudioTranscriptSettings = {
  baseUrl: "https://audio-transcript.com",
  email: "",
  token: "",
  notesFolder: "Audio Transcripts",
  audioFolder: "Audio Transcripts/audio",
  includeStudioAudio: true,
  includeSummary: true,
  overwriteExisting: false,
};

interface ApiErrorResponse {
  error?: string;
}

interface LoginResponse extends ApiErrorResponse {
  token?: string;
  user?: {
    email?: string;
  };
}

interface RecordingListItem {
  id: number;
  uuid?: string;
  seq_number?: number;
  custom_title?: string | null;
  status?: string;
  duration_sec?: number | null;
  transcript_preview?: string | null;
  detected_language?: string | null;
  created_at?: string;
  updated_at?: string;
}

interface RecordingsListResponse extends ApiErrorResponse {
  recordings?: RecordingListItem[];
}

interface RecordingDetail extends RecordingListItem {
  transcript_text?: string | null;
  summary_text?: string | null;
  audio_relpath?: string | null;
  structured_json?: {
    studio_audio_relpath?: string | null;
    original_audio_relpath?: string | null;
    [key: string]: unknown;
  } | null;
}

function getErrorMessage(err: unknown): string {
  if (err instanceof Error) return err.message;
  return String(err);
}

function createSvgIcon(parent: HTMLElement, pathData: string): void {
  const svgNs = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(svgNs, "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("aria-hidden", "true");
  const path = document.createElementNS(svgNs, "path");
  path.setAttribute("d", pathData);
  svg.appendChild(path);
  parent.appendChild(svg);
}

function sanitizeFileName(name: string): string {
  return name
    .replace(/[\\/:*?"<>|]/g, "-")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 100);
}

function formatDuration(sec?: number | null): string {
  if (!sec || sec <= 0) return "0:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

function extFromContentType(contentType?: string): string {
  const ct = (contentType || "").toLowerCase();
  if (ct.includes("audio/mpeg") || ct.includes("mp3")) return "mp3";
  if (ct.includes("audio/wav") || ct.includes("wav")) return "wav";
  if (ct.includes("audio/ogg") || ct.includes("ogg")) return "ogg";
  if (ct.includes("audio/webm") || ct.includes("webm")) return "webm";
  return "m4a";
}

function htmlToMarkdown(raw?: string | null): string {
  if (!raw) return "";
  let text = raw;

  if (/<[a-z][\s\S]*>/i.test(text)) {
    text = text
      .replace(/<br\s*\/?>/gi, "\n")
      .replace(/<\/p>/gi, "\n\n")
      .replace(/<p[^>]*>/gi, "")
      .replace(/<h1[^>]*>(.*?)<\/h1>/gi, "# $1\n\n")
      .replace(/<h2[^>]*>(.*?)<\/h2>/gi, "## $1\n\n")
      .replace(/<h3[^>]*>(.*?)<\/h3>/gi, "### $1\n\n")
      .replace(/<(strong|b)[^>]*>(.*?)<\/(strong|b)>/gi, "**$2**")
      .replace(/<(em|i)[^>]*>(.*?)<\/(em|i)>/gi, "*$2*")
      .replace(/<li[^>]*>(.*?)<\/li>/gi, "- $1\n")
      .replace(/<\/?(ul|ol|div|span)[^>]*>/gi, "")
      .replace(/<[^>]+>/g, "")
      .replace(/&nbsp;/g, " ")
      .replace(/&amp;/g, "&")
      .replace(/&lt;/g, "<")
      .replace(/&gt;/g, ">")
      .replace(/&quot;/g, '"')
      .replace(/&#39;/g, "'");
  }

  return text.replace(/\n{3,}/g, "\n\n").trim();
}

export default class AudioTranscriptPlugin extends Plugin {
  settings: AudioTranscriptSettings;

  async onload() {
    await this.loadSettings();

    this.addRibbonIcon("mic", "Audio Transcript: Import Recordings", () => {
      if (!this.settings.token) {
        new Notice("Please log in to Audio Transcript in the plugin settings first.");
        return;
      }
      new RecordingsModal(this.app, this).open();
    });

    this.addCommand({
      id: "browse-import-recordings",
      name: "Browse & Import Recordings",
      callback: () => {
        if (!this.settings.token) {
          new Notice("Please log in to Audio Transcript in the plugin settings first.");
          return;
        }
        new RecordingsModal(this.app, this).open();
      },
    });

    this.addCommand({
      id: "sync-all-new-recordings",
      name: "Sync All New Recordings",
      callback: async () => {
        if (!this.settings.token) {
          new Notice("Please log in to Audio Transcript in the plugin settings first.");
          return;
        }
        await this.syncAllNewRecordings();
      },
    });

    this.addSettingTab(new AudioTranscriptSettingTab(this.app, this));
  }

  async loadSettings() {
    const saved = (await this.loadData()) as Partial<AudioTranscriptSettings> | null;
    this.settings = Object.assign({}, DEFAULT_SETTINGS, saved ?? {});
  }

  async saveSettings() {
    await this.saveData(this.settings);
  }

  getApiBase(): string {
    return (this.settings.baseUrl || "https://audio-transcript.com").replace(/\/+$/, "");
  }

  async login(email: string, password: string): Promise<void> {
    const res = await requestUrl({
      url: `${this.getApiBase()}/api/auth/login`,
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
      throw: false,
    });

    const data = res.json as LoginResponse | null;
    if (res.status !== 200 || !data?.token) {
      throw new Error(data?.error || `Login failed (HTTP ${res.status})`);
    }

    this.settings.email = data.user?.email || email;
    this.settings.token = data.token;
    await this.saveSettings();
  }

  async logout(): Promise<void> {
    this.settings.token = "";
    await this.saveSettings();
  }

  async fetchRecordings(search = ""): Promise<RecordingListItem[]> {
    const query = search ? `?search=${encodeURIComponent(search)}` : "";
    const res = await requestUrl({
      url: `${this.getApiBase()}/api/recordings${query}`,
      method: "GET",
      headers: {
        Authorization: `Bearer ${this.settings.token}`,
      },
      throw: false,
    });

    const data = res.json as RecordingsListResponse | null;
    if (res.status === 401) {
      throw new Error("Session expired. Please log in again in Settings.");
    }
    if (res.status !== 200) {
      throw new Error(data?.error || `Failed to fetch recordings (HTTP ${res.status})`);
    }

    return data?.recordings ?? [];
  }

  async fetchRecordingDetail(id: number): Promise<RecordingDetail> {
    const res = await requestUrl({
      url: `${this.getApiBase()}/api/recordings/${id}`,
      method: "GET",
      headers: {
        Authorization: `Bearer ${this.settings.token}`,
      },
      throw: false,
    });

    const errData = res.json as ApiErrorResponse | null;
    if (res.status === 401) {
      throw new Error("Session expired. Please log in again in Settings.");
    }
    if (res.status === 402 || res.status === 403) {
      throw new Error(
        errData?.error ||
          "An active subscription via audio-transcript.com or the Audio Transcript iOS/Android app is required."
      );
    }
    if (res.status !== 200) {
      throw new Error(errData?.error || `Failed to load recording #${id} (HTTP ${res.status})`);
    }

    return res.json as RecordingDetail;
  }

  async downloadAudio(
    id: number,
    variant: "original" | "studio"
  ): Promise<{ buffer: ArrayBuffer; ext: string } | null> {
    const res = await requestUrl({
      url: `${this.getApiBase()}/api/recordings/${id}/audio?variant=${variant}`,
      method: "GET",
      headers: {
        Authorization: `Bearer ${this.settings.token}`,
      },
      throw: false,
    });

    if (res.status !== 200 || !res.arrayBuffer || res.arrayBuffer.byteLength < 100) {
      return null;
    }

    const contentType = res.headers["content-type"] || res.headers["Content-Type"];
    return {
      buffer: res.arrayBuffer,
      ext: extFromContentType(contentType),
    };
  }

  async ensureFolder(folderPath: string): Promise<void> {
    const normalized = normalizePath(folderPath);
    if (!normalized) return;
    const parts = normalized.split("/");
    let current = "";
    for (const part of parts) {
      current = current ? `${current}/${part}` : part;
      if (!this.app.vault.getAbstractFileByPath(current)) {
        await this.app.vault.createFolder(current);
      }
    }
  }

  getNotePath(rec: RecordingListItem): string {
    const rawTitle = rec.custom_title?.trim() || `Recording #${rec.seq_number || rec.id}`;
    const safeTitle = sanitizeFileName(rawTitle);
    const folder = normalizePath(this.settings.notesFolder || "Audio Transcripts");
    return normalizePath(`${folder}/${safeTitle} (${rec.id}).md`);
  }

  async importRecording(id: number, openAfter = false): Promise<TFile | null> {
    const detail = await this.fetchRecordingDetail(id);
    const notePath = this.getNotePath(detail);

    const existing = this.app.vault.getAbstractFileByPath(notePath);
    if (existing instanceof TFile && !this.settings.overwriteExisting) {
      if (openAfter) {
        await this.app.workspace.getLeaf(false).openFile(existing);
      }
      return existing;
    }

    const notesFolder = normalizePath(this.settings.notesFolder || "Audio Transcripts");
    const audioFolder = normalizePath(this.settings.audioFolder || "Audio Transcripts/audio");
    await this.ensureFolder(notesFolder);
    await this.ensureFolder(audioFolder);

    let originalAudioFile: string | null = null;
    const origDownload = await this.downloadAudio(id, "original");
    if (origDownload) {
      const fileName = `recording-${id}-original.${origDownload.ext}`;
      const audioPath = normalizePath(`${audioFolder}/${fileName}`);
      const existingAudio = this.app.vault.getAbstractFileByPath(audioPath);
      if (existingAudio instanceof TFile) {
        await this.app.vault.modifyBinary(existingAudio, origDownload.buffer);
      } else {
        await this.app.vault.createBinary(audioPath, origDownload.buffer);
      }
      originalAudioFile = fileName;
    }

    let studioAudioFile: string | null = null;
    const hasStudio = Boolean(detail.structured_json?.studio_audio_relpath);
    if (this.settings.includeStudioAudio && hasStudio) {
      const studioDownload = await this.downloadAudio(id, "studio");
      if (studioDownload) {
        const fileName = `recording-${id}-studio.${studioDownload.ext}`;
        const audioPath = normalizePath(`${audioFolder}/${fileName}`);
        const existingAudio = this.app.vault.getAbstractFileByPath(audioPath);
        if (existingAudio instanceof TFile) {
          await this.app.vault.modifyBinary(existingAudio, studioDownload.buffer);
        } else {
          await this.app.vault.createBinary(audioPath, studioDownload.buffer);
        }
        studioAudioFile = fileName;
      }
    }

    const title = detail.custom_title?.trim() || `Recording #${detail.seq_number || detail.id}`;
    const createdDate = detail.created_at ? detail.created_at.slice(0, 10) : "";
    const transcriptMd = htmlToMarkdown(detail.transcript_text);
    const summaryMd = htmlToMarkdown(detail.summary_text);

    const lines: string[] = [
      "---",
      `audio_transcript_id: ${detail.id}`,
      `seq_number: ${detail.seq_number || detail.id}`,
      `created: "${createdDate}"`,
      `duration: "${formatDuration(detail.duration_sec)}"`,
      `language: "${detail.detected_language || ""}"`,
      `has_studio_audio: ${Boolean(studioAudioFile)}`,
      `source: "${this.getApiBase()}/recordings/${detail.id}"`,
      "---",
      "",
      `# ${title}`,
      "",
    ];

    if (originalAudioFile || studioAudioFile) {
      lines.push("## Audio");
      if (originalAudioFile) {
        lines.push(`**Original Voice:**`);
        lines.push(`![[${originalAudioFile}]]`);
        lines.push("");
      }
      if (studioAudioFile) {
        lines.push(`**Studio Mix:**`);
        lines.push(`![[${studioAudioFile}]]`);
        lines.push("");
      }
    }

    if (this.settings.includeSummary && summaryMd) {
      lines.push("## Summary");
      lines.push(summaryMd);
      lines.push("");
    }

    lines.push("## Transcript");
    lines.push(transcriptMd || "_No transcript available yet._");
    lines.push("");

    const content = lines.join("\n");

    let file: TFile;
    if (existing instanceof TFile) {
      await this.app.vault.modify(existing, content);
      file = existing;
    } else {
      file = await this.app.vault.create(notePath, content);
    }

    if (openAfter) {
      await this.app.workspace.getLeaf(false).openFile(file);
    }

    return file;
  }

  async syncAllNewRecordings(): Promise<void> {
    const notice = new Notice("Fetching recordings from Audio Transcript...", 0);
    try {
      const list = await this.fetchRecordings();
      let imported = 0;
      let skipped = 0;

      for (const item of list) {
        const notePath = this.getNotePath(item);
        const exists = Boolean(this.app.vault.getAbstractFileByPath(notePath));
        if (exists && !this.settings.overwriteExisting) {
          skipped++;
          continue;
        }
        await this.importRecording(item.id, false);
        imported++;
      }

      notice.hide();
      new Notice(`Sync complete: ${imported} imported, ${skipped} skipped.`);
    } catch (err: unknown) {
      notice.hide();
      new Notice(`Sync error: ${getErrorMessage(err)}`);
    }
  }
}

class RecordingsModal extends Modal {
  plugin: AudioTranscriptPlugin;
  recordings: RecordingListItem[] = [];
  listEl: HTMLElement;
  searchQuery = "";

  constructor(app: App, plugin: AudioTranscriptPlugin) {
    super(app);
    this.plugin = plugin;
  }

  async onOpen() {
    const { contentEl } = this;
    contentEl.empty();
    contentEl.createEl("h2", { text: "Audio Transcript – Import Recordings" });

    const headerEl = contentEl.createDiv({ cls: "at-modal-header" });
    const searchInput = headerEl.createEl("input", {
      type: "text",
      placeholder: "Search recordings...",
      cls: "at-search-input",
    });

    const syncAllBtn = headerEl.createEl("button", { text: "Sync All New" });
    syncAllBtn.addEventListener("click", () => {
      void (async () => {
        syncAllBtn.disabled = true;
        await this.plugin.syncAllNewRecordings();
        syncAllBtn.disabled = false;
        this.renderList();
      })();
    });

    this.listEl = contentEl.createDiv({ cls: "at-recording-list" });
    this.listEl.setText("Loading recordings...");

    let debounceTimer: number | null = null;
    searchInput.addEventListener("input", () => {
      this.searchQuery = searchInput.value.trim();
      if (debounceTimer) window.clearTimeout(debounceTimer);
      debounceTimer = window.setTimeout(() => {
        void this.loadRecordings();
      }, 300);
    });

    await this.loadRecordings();
  }

  async loadRecordings() {
    this.listEl.empty();
    this.listEl.setText("Loading...");
    try {
      this.recordings = await this.plugin.fetchRecordings(this.searchQuery);
      this.renderList();
    } catch (err: unknown) {
      this.listEl.empty();
      this.listEl.setText(`Error: ${getErrorMessage(err)}`);
    }
  }

  renderList() {
    this.listEl.empty();
    if (!this.recordings.length) {
      this.listEl.setText("No recordings found.");
      return;
    }

    for (const rec of this.recordings) {
      const row = this.listEl.createDiv({ cls: "at-recording-item" });
      const info = row.createDiv({ cls: "at-recording-info" });

      const title = rec.custom_title?.trim() || `Recording #${rec.seq_number || rec.id}`;
      info.createDiv({ cls: "at-recording-title", text: title });

      const meta = info.createDiv({ cls: "at-recording-meta" });
      const dateStr = rec.created_at ? rec.created_at.slice(0, 10) : "";
      meta.createSpan({ text: dateStr });
      meta.createSpan({ text: `• ${formatDuration(rec.duration_sec)}` });
      if (rec.detected_language) {
        meta.createSpan({ text: `• ${rec.detected_language.toUpperCase()}` });
      }

      const notePath = this.plugin.getNotePath(rec);
      const alreadyExists = Boolean(this.app.vault.getAbstractFileByPath(notePath));

      const btn = row.createEl("button", {
        text: alreadyExists && !this.plugin.settings.overwriteExisting ? "Open" : "Import",
      });

      btn.addEventListener("click", () => {
        void (async () => {
          btn.disabled = true;
          btn.setText("Importing...");
          try {
            await this.plugin.importRecording(rec.id, true);
            new Notice(`Imported "${title}"`);
            this.close();
          } catch (err: unknown) {
            new Notice(`Import failed: ${getErrorMessage(err)}`);
            btn.disabled = false;
            btn.setText("Import");
          }
        })();
      });
    }
  }

  onClose() {
    this.contentEl.empty();
  }
}

class AudioTranscriptSettingTab extends PluginSettingTab {
  plugin: AudioTranscriptPlugin;
  private passwordInput = "";

  constructor(app: App, plugin: AudioTranscriptPlugin) {
    super(app, plugin);
    this.plugin = plugin;
  }

  display(): void {
    const { containerEl } = this;
    containerEl.empty();

    // Header with real App Logo
    const headerEl = containerEl.createDiv({ cls: "at-settings-header" });
    headerEl.createEl("img", {
      cls: "at-settings-logo",
      attr: {
        src: LOGO_DATA_URI,
        alt: "Audio Transcript Logo",
      },
    });
    headerEl.createDiv({ text: "Audio Transcript App", cls: "at-settings-title" });

    // Subscription Notice + App Store / Google Play Download Buttons
    const noticeEl = containerEl.createDiv({ cls: "at-pro-notice" });
    noticeEl.createEl("strong", { text: "Subscription Required: " });
    noticeEl.appendText(
      "To import transcribed text, recordings, and audio files, you need an active subscription either via the "
    );
    noticeEl.createEl("a", {
      text: "audio-transcript.com",
      href: "https://audio-transcript.com/",
    });
    noticeEl.appendText(" website or through the Audio Transcript iOS or Android app.");

    const badgesEl = noticeEl.createDiv({ cls: "at-store-badges" });

    // App Store Button
    const iosBtn = badgesEl.createEl("a", {
      cls: "at-store-btn",
      href: APP_STORE_URL,
      attr: { target: "_blank", rel: "noopener noreferrer" },
    });
    const iosIcon = iosBtn.createSpan();
    createSvgIcon(iosIcon, APPLE_ICON_PATH);
    const iosText = iosBtn.createDiv({ cls: "at-store-btn-text" });
    iosText.createSpan({ cls: "at-store-btn-sub", text: "Download on the" });
    iosText.createSpan({ cls: "at-store-btn-main", text: "App Store" });

    // Google Play Button
    const androidBtn = badgesEl.createEl("a", {
      cls: "at-store-btn",
      href: PLAY_STORE_URL,
      attr: { target: "_blank", rel: "noopener noreferrer" },
    });
    const androidIcon = androidBtn.createSpan();
    createSvgIcon(androidIcon, PLAY_ICON_PATH);
    const androidText = androidBtn.createDiv({ cls: "at-store-btn-text" });
    androidText.createSpan({ cls: "at-store-btn-sub", text: "Get it on" });
    androidText.createSpan({ cls: "at-store-btn-main", text: "Google Play" });

    // Connection Status
    const statusSetting = new Setting(containerEl).setName("Account Status");
    if (this.plugin.settings.token) {
      statusSetting.descEl.createSpan({
        cls: "at-status-connected",
        text: `Connected as ${this.plugin.settings.email}`,
      });
      statusSetting.addButton((btn) =>
        btn
          .setButtonText("Log out")
          .setWarning()
          .onClick(async () => {
            await this.plugin.logout();
            new Notice("Logged out of Audio Transcript.");
            this.display();
          })
      );
    } else {
      statusSetting.descEl.createSpan({
        cls: "at-status-disconnected",
        text: "Not logged in",
      });
    }

    new Setting(containerEl)
      .setName("Server URL")
      .setDesc("Base URL of your Audio Transcript web app.")
      .addText((text) =>
        text
          .setPlaceholder("https://audio-transcript.com")
          .setValue(this.plugin.settings.baseUrl)
          .onChange(async (value) => {
            this.plugin.settings.baseUrl = value.trim();
            await this.plugin.saveSettings();
          })
      );

    if (!this.plugin.settings.token) {
      new Setting(containerEl)
        .setName("Email")
        .addText((text) =>
          text
            .setPlaceholder("you@example.com")
            .setValue(this.plugin.settings.email)
            .onChange(async (value) => {
              this.plugin.settings.email = value.trim();
              await this.plugin.saveSettings();
            })
        );

      new Setting(containerEl)
        .setName("Password")
        .setDesc("Used once to fetch a 30-day JWT token. Your password is not saved.")
        .addText((text) => {
          text.inputEl.type = "password";
          text
            .setPlaceholder("••••••••")
            .setValue(this.passwordInput)
            .onChange((value) => {
              this.passwordInput = value;
            });
        })
        .addButton((btn) =>
          btn
            .setButtonText("Log in")
            .setCta()
            .onClick(async () => {
              if (!this.plugin.settings.email || !this.passwordInput) {
                new Notice("Please enter both email and password.");
                return;
              }
              btn.setDisabled(true);
              btn.setButtonText("Logging in...");
              try {
                await this.plugin.login(this.plugin.settings.email, this.passwordInput);
                this.passwordInput = "";
                new Notice("Successfully logged in to Audio Transcript!");
                this.display();
              } catch (err: unknown) {
                new Notice(`Login failed: ${getErrorMessage(err)}`);
                btn.setDisabled(false);
                btn.setButtonText("Log in");
              }
            })
        );
    }

    new Setting(containerEl).setName("Import Options").setHeading();

    new Setting(containerEl)
      .setName("Notes Folder")
      .setDesc("Vault folder where imported Markdown notes will be saved.")
      .addText((text) =>
        text
          .setPlaceholder("Audio Transcripts")
          .setValue(this.plugin.settings.notesFolder)
          .onChange(async (value) => {
            this.plugin.settings.notesFolder = value.trim() || "Audio Transcripts";
            await this.plugin.saveSettings();
          })
      );

    new Setting(containerEl)
      .setName("Audio Folder")
      .setDesc("Vault folder where downloaded audio files will be stored.")
      .addText((text) =>
        text
          .setPlaceholder("Audio Transcripts/audio")
          .setValue(this.plugin.settings.audioFolder)
          .onChange(async (value) => {
            this.plugin.settings.audioFolder = value.trim() || "Audio Transcripts/audio";
            await this.plugin.saveSettings();
          })
      );

    new Setting(containerEl)
      .setName("Download Studio Audio")
      .setDesc("Also download and embed the Studio Mix audio when available.")
      .addToggle((toggle) =>
        toggle
          .setValue(this.plugin.settings.includeStudioAudio)
          .onChange(async (value) => {
            this.plugin.settings.includeStudioAudio = value;
            await this.plugin.saveSettings();
          })
      );

    new Setting(containerEl)
      .setName("Include AI Summary")
      .setDesc("Add the AI summary section above the transcript if present.")
      .addToggle((toggle) =>
        toggle
          .setValue(this.plugin.settings.includeSummary)
          .onChange(async (value) => {
            this.plugin.settings.includeSummary = value;
            await this.plugin.saveSettings();
          })
      );

    new Setting(containerEl)
      .setName("Overwrite Existing Notes")
      .setDesc("Off by default so your edited transcripts are never overwritten.")
      .addToggle((toggle) =>
        toggle
          .setValue(this.plugin.settings.overwriteExisting)
          .onChange(async (value) => {
            this.plugin.settings.overwriteExisting = value;
            await this.plugin.saveSettings();
          })
      );
  }
}
