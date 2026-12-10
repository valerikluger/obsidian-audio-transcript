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

    new Setting(containerEl).setName("Import").setHeading();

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
