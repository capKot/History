import { GoogleGenAI } from '@google/genai';
import { AlternateBranch } from '../data/historyData';

export interface DivergenceParams {
  scenarioPrompt: string;
  divergenceEra: 'ancient' | 'medieval' | 'early-modern' | 'modern';
  targetYear: string;
  techAcceleration: number; // 1 to 5
  geopoliticalStability: number; // 1 to 5
  culturalFusion: number; // 1 to 5
}

export async function simulateDivergence(params: DivergenceParams): Promise<AlternateBranch> {
  const apiKey = (typeof process !== 'undefined' && process.env?.GEMINI_API_KEY) || (import.meta as unknown as { env: { VITE_GEMINI_API_KEY?: string } }).env?.VITE_GEMINI_API_KEY;

  if (apiKey && apiKey !== 'MY_GEMINI_API_KEY' && apiKey.length > 5) {
    try {
      const ai = new GoogleGenAI({ apiKey });
      const promptText = `
You are the ChronoVortex Spacetime Chronicler in a graphic-novel comic-book history app.
Given this historical divergence point: "${params.scenarioPrompt}"
Era: ${params.divergenceEra}, Approximate Year: ${params.targetYear}.
Parameters:
- Tech Acceleration: ${params.techAcceleration}/5
- Geopolitical Stability: ${params.geopoliticalStability}/5
- Cultural Fusion: ${params.culturalFusion}/5

Generate a vivid, comic-book styled alternate history breakdown in JSON format.
Return ONLY valid JSON matching this structure:
{
  "title": "Short dramatic comic title",
  "tagline": "PUNCHY ALL-CAPS COMIC TAGLINE WITH EXCLAMATION",
  "premise": "2-3 sentences explaining the exact divergence point and why history swung away from canonical reality.",
  "panels": [
    {
      "panelNumber": 1,
      "title": "Panel 1 Title",
      "caption": "Dramatic comic panel caption describing the scene...",
      "dialogue": { "speaker": "Historical Figure", "text": "Their urgent spoken line" },
      "impactMetric": { "label": "Short Metric Label", "value": 85 }
    },
    {
      "panelNumber": 2,
      "title": "Panel 2 Title",
      "caption": "Immediate 20-50 year aftermath caption...",
      "dialogue": { "speaker": "Historical Figure", "text": "Spoken line" },
      "impactMetric": { "label": "Short Metric Label", "value": 90 }
    },
    {
      "panelNumber": 3,
      "title": "Panel 3 Title",
      "caption": "The 100-300 year butterfly effect across science, trade, and empires...",
      "dialogue": { "speaker": "Scholar or Leader", "text": "Spoken line" },
      "impactMetric": { "label": "Short Metric Label", "value": 80 }
    },
    {
      "panelNumber": 4,
      "title": "Panel 4 Title (The Altered 2026 Present)",
      "caption": "What does our world look like today in this timeline?...",
      "dialogue": { "speaker": "Vortex Chronicler", "text": "Reflective spoken line" },
      "impactMetric": { "label": "Short Metric Label", "value": 95 }
    }
  ],
  "butterflyEffects": [
    { "domain": "Geopolitics", "canonicalReality": "What really happened...", "divergentReality": "What happens here..." },
    { "domain": "Technology & Science", "canonicalReality": "What really happened...", "divergentReality": "What happens here..." },
    { "domain": "Culture & Philosophy", "canonicalReality": "What really happened...", "divergentReality": "What happens here..." },
    { "domain": "Global Economy", "canonicalReality": "What really happened...", "divergentReality": "What happens here..." }
  ],
  "verdictAnalysis": "Deep historical causal analysis on why this hinge point mattered.",
  "historianNotes": "Real-world primary sources or tactical context that made this alternate path plausible."
}
`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.8-flash',
        contents: promptText,
        config: {
          responseMimeType: 'application/json',
          temperature: 0.7,
        }
      });

      const text = response.text;
      if (text) {
        const parsed = JSON.parse(text);
        return {
          id: `custom-${Date.now()}`,
          title: parsed.title || 'The Divergent Nexus',
          divergenceYear: params.targetYear || 'Unknown BCE/CE',
          anchorEventId: 'custom',
          scenarioQuestion: params.scenarioPrompt,
          heroImage: '/src/assets/images/chronovortex_hero_comic_1792137372964.jpg',
          tagline: parsed.tagline || 'REALITY SHATTERED ACROSS TIME!',
          premise: parsed.premise || 'The spacetime continuum has diverged.',
          panels: parsed.panels || [],
          butterflyEffects: parsed.butterflyEffects || [],
          verdictAnalysis: parsed.verdictAnalysis || 'Significant historical cascade identified.',
          historianNotes: parsed.historianNotes || 'Calculated from historical branching metrics.'
        };
      }
    } catch (e) {
      console.warn('Gemini API call failed or fallback triggered:', e);
    }
  }

  // Realistic Algorithmic Fallback Engine
  return generateDeterministicDivergence(params);
}

function generateDeterministicDivergence(params: DivergenceParams): AlternateBranch {
  const query = params.scenarioPrompt.toLowerCase();
  const year = params.targetYear || 'Crucial Turning Point';

  let title = 'The Great Divergence Matrix';
  let tagline = 'TIMELINE FRACTURE! THE PAST RE-ARCHITECTED!';
  let premise = `At the threshold of ${year}, a pivotal decision altered the trajectory of human civilization. The canonical flow of events dissolved, catalyzing new institutional and cultural realities.`;

  if (query.includes('alexander')) {
    title = 'The Greco-Asian Imperium: Alexander Consolidates';
    tagline = 'ATHENS TO PATALIPUTRA! THE GOLDEN SYNCRETISM!';
    premise = 'Alexander survives Babylon in 323 BCE, binding Macedonia, Persia, and the Mauryan frontier into an enduring tri-continental commonwealth of commerce and philosophy.';
  } else if (query.includes('rome') || query.includes('caesar')) {
    title = 'Pax Perpetua: The Unbroken Republic of Caesar';
    tagline = 'THE MARCH IDES PACIFIED! ROME MARCHES EAST!';
    premise = 'Julius Caesar survives the Senate conspiracy of 44 BCE, securing Rome against civil war and leading a triumphant pacification of Parthia to open direct land routes to Han China.';
  } else if (query.includes('constantinople') || query.includes('byzantine')) {
    title = 'The Citadel of the Golden Horn: Constantinople 1453';
    tagline = 'THEODOSIAN SHIELD HOLDS! THE AGE OF CANALS!';
    premise = 'The Theodosian Walls withstand Mehmed II’s bombard assault in 1453. The Byzantine maritime republic retains the Levant, delaying Atlantic exploration by centuries.';
  } else if (query.includes('ashoka') || query.includes('kalinga')) {
    title = 'The Iron Wheel of Magadha: Ashoka the Conqueror';
    tagline = 'ARTHASHASTRA TRIUMPHANT! EXPANSION BEYOND THE SEAS!';
    premise = 'Emperor Ashoka channels the military momentum of Kalinga into oceanic naval conquest across the Bay of Bengal, founding an expansive pan-Asian trade hegemony.';
  } else if (query.includes('india') || query.includes('1857') || query.includes('rebellion')) {
    title = 'The Federal Commonwealth of Hindustan: 1857 Victory';
    tagline = 'COMPANY IN SOLVENCY! INDEPENDENCE 90 YEARS EARLY!';
    premise = 'United military coordination across Awadh, Delhi, and Jhansi expels British East India Company forces in 1857, inaugurating an autonomous sovereign industrial union.';
  } else if (query.includes('library') || query.includes('alexandria')) {
    title = 'The Eternal Codex: Alexandria Preserved';
    tagline = 'ANCIENT CYBERNETICS & STEAM! RENAISSANCE AT 100 BCE!';
    premise = 'The Great Library of Alexandria survives unharmed. Hero of Alexandria’s steam aeolipile and Archimedean mechanics are mass-engineered into water-pump factories across the Mediterranean.';
  }

  const techFactor = params.techAcceleration * 20;
  const geoFactor = params.geopoliticalStability * 20;
  const fusionFactor = params.culturalFusion * 20;

  return {
    id: `vortex-${Date.now()}`,
    title,
    divergenceYear: year,
    anchorEventId: 'custom-anchor',
    scenarioQuestion: params.scenarioPrompt,
    heroImage: '/src/assets/images/chronovortex_hero_comic_1792137372964.jpg',
    tagline,
    premise,
    panels: [
      {
        panelNumber: 1,
        title: 'The Flashpoint of Divergence',
        caption: `AT THE ZERO HOUR (${year}): A fateful refusal shatters the canonical timeline. Key leaders pivot away from war toward consolidation, sending shockwaves through surrounding territories!`,
        dialogue: {
          speaker: 'The Divergent Architect',
          text: '“We stand at the crossroads of destiny. The old paradigm ends today!”'
        },
        impactMetric: { label: 'Flashpoint Intensity', value: 88 }
      },
      {
        panelNumber: 2,
        title: 'The Immediate Shockwave (1–30 Years)',
        caption: `NEW ALLIANCES EMERGE: Border conflicts cease as trade corridors open. Regional economies surge by redirecting war budgets into infrastructure and naval expeditions.`,
        dialogue: {
          speaker: 'Grand Emissary',
          text: '“Where legions once traded iron, our merchants now trade silk, cedar, and astronomy!”'
        },
        impactMetric: { label: 'Geopolitical Stability', value: Math.min(100, geoFactor + 15) }
      },
      {
        panelNumber: 3,
        title: 'The Century Butterfly Effect',
        caption: `SCIENTIFIC ACCELERATION: Knowledge networks multiply. Cross-continental scholars translate medical, mathematical, and logistical treatises, generating rapid mechanical innovations.`,
        dialogue: {
          speaker: 'Master Scholar',
          text: '“By pooling the observations of three continents, what took millennia now unfolds in decades!”'
        },
        impactMetric: { label: 'Scientific Output', value: Math.min(100, techFactor + 10) }
      },
      {
        panelNumber: 4,
        title: 'The Altered 2026 Present',
        caption: `THE MODERN VORTEX REALITY: An enlightened global civilization characterized by high inter-cultural exchange, sustainable civic architecture, and accelerated space exploration.`,
        dialogue: {
          speaker: 'Vortex Observer',
          text: '“This timeline bypassed the protracted dark ages, unlocking human potential centuries ahead of our own world.”'
        },
        impactMetric: { label: 'Civilizational Synthesis', value: Math.min(100, fusionFactor + 18) }
      }
    ],
    butterflyEffects: [
      {
        domain: 'Geopolitics',
        canonicalReality: 'Protracted multi-decade wars depleted empires and created power vacuums.',
        divergentReality: 'Strategic confederation or early truce established lasting multilateral regional pacts.'
      },
      {
        domain: 'Technology & Science',
        canonicalReality: 'Technological discoveries were isolated in regional enclaves for centuries.',
        divergentReality: `Accelerated knowledge transmission raised technical capacity across mathematics, metallurgy, and navigation (Metric index: ${techFactor}%).`
      },
      {
        domain: 'Culture & Philosophy',
        canonicalReality: 'Imperial hegemony led to cultural assimilation or mutual distrust.',
        divergentReality: `Syncretic linguistic and architectural exchange fostered enduring pluralism (Cultural fusion index: ${fusionFactor}%).`
      },
      {
        domain: 'Global Economy',
        canonicalReality: 'Merchant routes were heavily taxed or severed by blockades.',
        divergentReality: 'Standardized civic weights and unified road-and-sea safety unlocked continental free trade.'
      }
    ],
    verdictAnalysis: `This divergence scenario illustrates the extreme fragility of historical turning points. Small variations in leadership decisions in ${year} prevent systemic collapses, yielding compounded social and scientific benefits over multiple generations.`,
    historianNotes: 'Historical counterfactual analysis relies on identifying structural prerequisites: when institutional and economic conditions are fertile, individual actions act as immediate catalysts.'
  };
}
