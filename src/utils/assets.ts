import profileImg from '../assets/profile.webp';
import ktsImg from '../assets/experiences/Event Executive Chairman of KTS 2022.webp';
import hmtiImg from '../assets/experiences/Ketua Umum HMTI.webp';
import ncsImg from '../assets/experiences/PBL Semester 3.webp';
import speechImg from '../assets/awards/Awarding Juara 2 Internal Competition Speech 2026.webp';
import smartCityImg from '../assets/awards/Awarding Juara 3 Internal Competition Smart City 2025.webp';
import kenaliBatikmuImg from '../assets/projects/Kenali Batikmu.webp';
import tulusbesarImg from '../assets/projects/Tulusbesar.webp';

const ASSET_MAP: Record<string, string> = {
  '/src/assets/profile.webp': profileImg,
  'src/assets/profile.webp': profileImg,
  '/src/assets/experiences/Ketua Umum HMTI.webp': hmtiImg,
  'src/assets/experiences/Ketua Umum HMTI.webp': hmtiImg,
  '/src/assets/experiences/Event Executive Chairman of KTS 2022.webp': ktsImg,
  'src/assets/experiences/Event Executive Chairman of KTS 2022.webp': ktsImg,
  '/src/assets/experiences/PBL Semester 3.webp': ncsImg,
  'src/assets/experiences/PBL Semester 3.webp': ncsImg,
  '/src/assets/awards/Awarding Juara 2 Internal Competition Speech 2026.webp': speechImg,
  'src/assets/awards/Awarding Juara 2 Internal Competition Speech 2026.webp': speechImg,
  '/src/assets/awards/Awarding Juara 3 Internal Competition Smart City 2025.webp': smartCityImg,
  'src/assets/awards/Awarding Juara 3 Internal Competition Smart City 2025.webp': smartCityImg,
  '/src/assets/projects/Kenali Batikmu.webp': kenaliBatikmuImg,
  'src/assets/projects/Kenali Batikmu.webp': kenaliBatikmuImg,
  '/src/assets/projects/Tulusbesar.webp': tulusbesarImg,
  'src/assets/projects/Tulusbesar.webp': tulusbesarImg,
};

export function resolveAsset(path?: string): string {
  if (!path) return profileImg;
  if (path.startsWith('https://')) return path;
  return ASSET_MAP[path] || profileImg;
}
