import { world, system } from "@minecraft/server";

// ワールド初期化時に実行
world.afterEvents.worldInitialize.subscribe(() => {
  world.sendMessage("§a[BEADON]§r アドオンが読み込まれました！");
});

// プレイヤー参加時に実行
world.afterEvents.playerSpawn.subscribe((event) => {
  if (event.initialSpawn) {
    event.player.sendMessage(`§e[BEADON]§r ようこそ、${event.player.name}さん！`);
  }
});
