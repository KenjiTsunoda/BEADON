import { world } from "@minecraft/server";

// プレイヤー参加時に実行
world.afterEvents.playerSpawn.subscribe((event) => {
  if (event.initialSpawn) {
    event.player.sendMessage(`§e[BEADON]§r ようこそ、${event.player.name}さん！`);
  }
});
