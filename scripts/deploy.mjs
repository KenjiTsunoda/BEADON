import fs from "fs";
import path from "path";

// --- 設定 ---
const COM_MOJANG = path.join(
  process.env.LOCALAPPDATA || "",
  "Packages/Microsoft.MinecraftUWP_8wekyb3d8bbwe/LocalState/games/com.mojang"
);
const BP_SRC = "BP";
const RP_SRC = "RP";
const BP_DEST = path.join(COM_MOJANG, "development_behavior_packs", "BEADON_BP");
const RP_DEST = path.join(COM_MOJANG, "development_resource_packs", "BEADON_RP");

function copyDir(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyDir(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

function deploy() {
  if (!fs.existsSync(COM_MOJANG)) {
    console.error(`❌ com.mojang が見つかりません: ${COM_MOJANG}`);
    console.error("   Minecraft 統合版がインストールされているか確認してください。");
    process.exit(1);
  }

  // 既存を削除して新しくコピー
  if (fs.existsSync(BP_DEST)) fs.rmSync(BP_DEST, { recursive: true });
  if (fs.existsSync(RP_DEST)) fs.rmSync(RP_DEST, { recursive: true });

  copyDir(BP_SRC, BP_DEST);
  copyDir(RP_SRC, RP_DEST);

  console.log(`✅ BP → ${BP_DEST}`);
  console.log(`✅ RP → ${RP_DEST}`);
  console.log("🎮 Minecraftで /reload を実行してください");
}

deploy();
