import type { SitePair } from './types';
import { parseSites } from './config';

/**
 * 内置站点对:扩展首次安装(或用户从未在配置页保存过)时的默认配置。
 * 与 apps/tauri/config/sites.json、apps/cdp/config/sites.json 同源——
 * 增删站点四处一起改(另加 chrome-extension options 示例与 README)。
 * anchorMapUrl 走打包约定路径 anchor-maps/<id>.json(gen-anchor-map 的 copyTo)。
 */
const RAW = [
  {
    id: 'orca',
    name: 'Orca 文档',
    origin: 'https://www.onorca.dev/docs',
    mirror: 'https://lif3ng-vibe.github.io/docs-cn/orca',
    anchorMapUrl: 'anchor-maps/orca.json',
  },
  {
    id: 'codegraph',
    name: 'CodeGraph 文档',
    origin: 'https://colbymchenry.github.io/codegraph',
    mirror: 'https://lif3ng-vibe.github.io/docs-cn/codegraph',
    anchorMapUrl: 'anchor-maps/codegraph.json',
  },
  {
    id: 'mattpocock-skills',
    name: 'Matt Pocock 技能库',
    origin: 'https://www.aihero.dev/skills',
    mirror: 'https://lif3ng-vibe.github.io/docs-cn/mattpocock-skills',
    anchorMapUrl: 'anchor-maps/mattpocock-skills.json',
    pageMapUrl: 'anchor-maps/mattpocock-skills.page-map.json',
  },
  {
    id: 'ai-coding-dictionary',
    name: 'AI 编程词典',
    origin: 'https://www.aihero.dev/ai-coding-dictionary',
    mirror: 'https://lif3ng-vibe.github.io/docs-cn/ai-coding-dictionary',
    anchorMapUrl: 'anchor-maps/ai-coding-dictionary.json',
    pageMapUrl: 'anchor-maps/ai-coding-dictionary.page-map.json',
  },
  {
    id: 'ai-memory',
    name: 'ai-memory 文档',
    origin: 'https://lif3ng-vibe.github.io/docs-cn/ai-memory-en',
    mirror: 'https://lif3ng-vibe.github.io/docs-cn/ai-memory',
    anchorMapUrl: 'anchor-maps/ai-memory.json',
  },

  {
    id: 'nimbus',
    name: 'Nimbus 文档',
    origin: 'https://nimbus-docs.com',
    mirror: 'https://lif3ng-vibe.github.io/docs-cn/nimbus',
    anchorMapUrl: 'anchor-maps/nimbus.json',
  },
  {
    id: 'openrig',
    name: 'OpenRig 文档',
    origin: 'https://lif3ng-vibe.github.io/docs-cn/openrig-en',
    mirror: 'https://lif3ng-vibe.github.io/docs-cn/openrig',
    anchorMapUrl: 'anchor-maps/openrig.json',
  },
  {
    id: 'herdr',
    name: 'Herdr 文档',
    origin: 'https://herdr.dev/docs',
    mirror: 'https://herdr.dev/zh-cn/docs',
    anchorMapUrl: 'anchor-maps/herdr.json',
    official: true,
  },
  {
    id: 'openship',
    name: 'OpenShip 文档',
    origin: 'https://openship.io/docs',
    mirror: 'https://lif3ng-vibe.github.io/docs-cn/openship/docs',
    anchorMapUrl: 'anchor-maps/openship.json',
  },
  {
    id: 'openshell',
    name: 'NVIDIA OpenShell 文档',
    origin: 'https://docs.nvidia.com/openshell/latest',
    mirror: 'https://lif3ng-vibe.github.io/docs-cn/openshell',
    anchorMapUrl: 'anchor-maps/openshell.json',
  },
  {
    id: 'agent-skills',
    name: 'Agent Skills 官方站',
    origin: 'https://skills.addy.ie',
    mirror: 'https://lif3ng-vibe.github.io/docs-cn/agent-skills',
    anchorMapUrl: 'anchor-maps/agent-skills.json',
  },
  {
    id: 'agency-agents',
    name: 'Agency Agents 文档',
    origin: 'https://lif3ng-vibe.github.io/docs-cn/agency-agents-en',
    mirror: 'https://lif3ng-vibe.github.io/docs-cn/agency-agents',
    anchorMapUrl: 'anchor-maps/agency-agents.json',
  },
  {
    id: 'tester-army-e2e',
    name: 'e2e 文档',
    origin: 'https://e2e.tester.army/docs',
    mirror: 'https://lif3ng-vibe.github.io/docs-cn/tester-army-e2e',
    anchorMapUrl: 'anchor-maps/tester-army-e2e.json',
  },
  {
    id: 'claude-mem',
    name: 'Claude-Mem 文档',
    origin: 'https://docs.claude-mem.ai',
    mirror: 'https://lif3ng-vibe.github.io/docs-cn/claude-mem',
    anchorMapUrl: 'anchor-maps/claude-mem.json',
  },
  {
    id: 'ai-sdk',
    name: 'AI SDK 文档',
    origin: 'https://ai-sdk.dev',
    mirror: 'https://lif3ng-vibe.github.io/docs-cn-2/ai-sdk',
    anchorMapUrl: 'anchor-maps/ai-sdk.json',
  },
  {
    id: 'pi',
    name: 'Pi 文档',
    origin: 'https://pi.dev/docs/latest',
    mirror: 'https://lif3ng-vibe.github.io/docs-cn/pi',
    anchorMapUrl: 'anchor-maps/pi.json',
  },
  {
    id: 'tailscale',
    name: 'Tailscale 文档',
    origin: 'https://tailscale.com',
    mirror: 'https://lif3ng-vibe.github.io/docs-cn-1/tailscale',
    anchorMapUrl: 'anchor-maps/tailscale.json',
  },
  {
    id: 'litellm',
    name: 'LiteLLM 文档',
    origin: 'https://docs.litellm.ai',
    mirror: 'https://lif3ng-vibe.github.io/docs-cn-2/litellm',
    anchorMapUrl: 'anchor-maps/litellm.json',
  },
  {
    id: 'coolify',
    name: 'Coolify 文档',
    origin: 'https://coolify.io',
    mirror: 'https://lif3ng-vibe.github.io/docs-cn-1/coolify',
    anchorMapUrl: 'anchor-maps/coolify.json',
  },
  {
    id: 'impeccable',
    name: 'Impeccable 线上镜像',
    origin: 'https://impeccable.style',
    mirror: 'https://lif3ng-vibe.github.io/docs-cn-2/impeccable-mirror',
    anchorMapUrl: 'anchor-maps/impeccable.json',
  },
  {
    id: 'hallmark',
    name: 'Hallmark 官网',
    origin: 'https://www.usehallmark.com',
    mirror: 'https://lif3ng-vibe.github.io/docs-cn/hallmark',
    anchorMapUrl: 'anchor-maps/hallmark.json',
  },
  {
    id: 'aihero',
    name: 'AI Hero 官网',
    origin: 'https://www.aihero.dev',
    mirror: 'https://lif3ng-vibe.github.io/docs-cn/aihero',
    anchorMapUrl: 'anchor-maps/aihero.json',
  },
  {
    id: 'ollama',
    name: 'Ollama 文档',
    origin: 'https://docs.ollama.com',
    mirror: 'https://lif3ng-vibe.github.io/docs-cn/ollama',
    anchorMapUrl: 'anchor-maps/ollama.json',
  },
  {
    id: 'lightpanda',
    name: 'Lightpanda 文档',
    origin: 'https://lightpanda.io/docs',
    mirror: 'https://lif3ng-vibe.github.io/docs-cn/lightpanda',
    anchorMapUrl: 'anchor-maps/lightpanda.json',
  },
  {
    id: 'handy',
    name: 'Handy 文档',
    origin: 'https://handy.computer/docs',
    mirror: 'https://lif3ng-vibe.github.io/docs-cn/handy/docs',
    anchorMapUrl: 'anchor-maps/handy.json',
  },
  {
    id: 'worktrunk',
    name: 'Worktrunk 文档',
    origin: 'https://worktrunk.dev',
    mirror: 'https://lif3ng-vibe.github.io/docs-cn/worktrunk',
    anchorMapUrl: 'anchor-maps/worktrunk.json',
  },
  {
    id: 'gstack',
    name: 'gstack 文档',
    origin: 'https://github.com/garrytan/gstack',
    mirror: 'https://lif3ng-vibe.github.io/docs-cn/gstack',
    anchorMapUrl: 'anchor-maps/gstack.json',
  },
  {
    id: 'agent-desktop',
    name: 'agent-desktop 文档',
    origin: 'https://agent-browser.dev/desktop',
    mirror: 'https://lif3ng-vibe.github.io/docs-cn/agent-desktop/desktop',
    anchorMapUrl: 'anchor-maps/agent-desktop.json',
  },
  {
    id: 'agent-browser',
    name: 'agent-browser 文档',
    origin: 'https://agent-browser.dev',
    mirror: 'https://lif3ng-vibe.github.io/docs-cn/agent-browser',
    anchorMapUrl: 'anchor-maps/agent-browser.json',
  },
  {
    id: 'astryx',
    name: 'Astryx 设计系统文档',
    origin: 'https://astryx.atmeta.com',
    mirror: 'https://lif3ng-vibe.github.io/docs-cn/astryx',
    anchorMapUrl: 'anchor-maps/astryx.json',
  },
  {
    id: 'herdr-dev',
    name: 'Herdr 官网',
    origin: 'https://herdr.dev',
    mirror: 'https://lif3ng-vibe.github.io/docs-cn/herdr',
    anchorMapUrl: 'anchor-maps/herdr-dev.json',
  },
  {
    id: 'diagram-design',
    name: 'Diagram Design 官网',
    origin: 'https://diagramdesign.dev',
    mirror: 'https://lif3ng-vibe.github.io/docs-cn/diagram-design',
    anchorMapUrl: 'anchor-maps/diagram-design.json',
  },
  {
    id: 'ag-ui',
    name: 'AG-UI 文档',
    origin: 'https://docs.ag-ui.com',
    mirror: 'https://lif3ng-vibe.github.io/docs-cn/ag-ui',
    anchorMapUrl: 'anchor-maps/ag-ui.json',
  },
  {
    id: 'app-store-compliance',
    name: 'App Store Compliance Playbook',
    origin: 'https://mjmirza.github.io/app-store-compliance',
    mirror: 'https://lif3ng-vibe.github.io/docs-cn/app-store-compliance',
    anchorMapUrl: 'anchor-maps/app-store-compliance.json',
  },
  {
    id: 'cli-anything',
    name: 'CLI-Anything Hub',
    origin: 'https://clianything.cc',
    mirror: 'https://lif3ng-vibe.github.io/docs-cn/cli-anything',
    anchorMapUrl: 'anchor-maps/cli-anything.json',
  },
  {
    id: 'opensre',
    name: 'OpenSRE 文档',
    origin: 'https://www.opensre.com/docs',
    mirror: 'https://lif3ng-vibe.github.io/docs-cn/opensre',
    anchorMapUrl: 'anchor-maps/opensre.json',
  },
  {
    id: 'openui',
    name: 'OpenUI 文档',
    origin: 'https://www.openui.com',
    mirror: 'https://lif3ng-vibe.github.io/docs-cn/openui',
    anchorMapUrl: 'anchor-maps/openui.json',
  },
  {
    id: 'openworker',
    name: 'OpenWorker 文档',
    origin: 'https://openworker.com',
    mirror: 'https://lif3ng-vibe.github.io/docs-cn/openworker',
    anchorMapUrl: 'anchor-maps/openworker.json',
  },
  {
    id: 'gpui',
    name: 'GPUI 文档',
    origin: 'https://gpui.rs',
    mirror: 'https://lif3ng-vibe.github.io/docs-cn/gpui',
    anchorMapUrl: 'anchor-maps/gpui.json',
  },
  {
    id: 'claude-code-best-practice',
    name: 'Claude Code 最佳实践',
    origin: 'https://github.com/shanraisshan/claude-code-best-practice',
    mirror: 'https://lif3ng-vibe.github.io/docs-cn/claude-code-best-practice',
    anchorMapUrl: 'anchor-maps/claude-code-best-practice.json',
  },
  {
    id: 'agentic-awesome-skills',
    name: 'Agentic Awesome Skills',
    origin: 'https://aaskills.tech',
    mirror: 'https://lif3ng-vibe.github.io/docs-cn/agentic-awesome-skills',
    anchorMapUrl: 'anchor-maps/agentic-awesome-skills.json',
  },
  {
    id: 'n8n',
    name: 'n8n 文档',
    origin: 'https://docs.n8n.io',
    mirror: 'https://lif3ng-vibe.github.io/docs-cn/n8n',
    anchorMapUrl: 'anchor-maps/n8n.json',
  },
] as const;

/** 解析一次并断言全绿:内置配置出错属构建期错误,不该静默兜底 */
const parsed = parseSites(RAW);
if (parsed.errors.length || parsed.sites.length !== RAW.length) {
  throw new Error(`内置站点对配置有误: ${parsed.errors.join('; ') || '数量不符'}`);
}

export const DEFAULT_SITES: readonly SitePair[] = parsed.sites;

/**
 * 老安装升级合并:用户保存过的配置 + 内置默认,按 id 合并(用户值优先)。
 *
 * 背景:dc_sites 是保存时的快照,内置新收录的站点不会自动出现。
 * savedDefaultIds 是保存那一刻的内置 id 快照(dc_defaults_at_save):
 *   - 内置新站(快照里没有的 id)自动补入——用户从没见过它,谈不上删过
 *   - 快照里有、用户配置里没有的 = 用户当时主动删过,不回补
 *   - 无快照(更早期安装)退化为按 id 合并,新站同样补入
 * 用户自定义站点(非内置 id)始终原样保留。
 */
export function mergeDefaultSites(
  saved: readonly SitePair[],
  savedDefaultIds: readonly string[] | undefined,
): SitePair[] {
  const savedIds = new Set(saved.map((s) => s.id));
  const merged = [...saved];
  for (const d of DEFAULT_SITES) {
    if (savedIds.has(d.id)) continue;
    // 该站在用户保存时还不存在 → 内置新站,补入
    if (savedDefaultIds === undefined || !savedDefaultIds.includes(d.id)) merged.push(d);
  }
  return merged;
}
