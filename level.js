const keyItem = { x: 100, y: 100, size: 12 };
const door = { x: 600, y: 350, width: 20, height: 60 };
const chip = { x: 620, y: 50, size: 15 };

function drawLevel(ctx) {
  // key
  ctx.fillStyle = "yellow";
  ctx.fillRect(keyItem.x, keyItem.y, keyItem.size, keyItem.size);

  // door
  ctx.fillStyle = player.hasKey ? "green" : "gray";
  ctx.fillRect(door.x, door.y, door.width, door.height);

  // chip
  ctx.fillStyle = "gold";
  ctx.fillRect(chip.x, chip.y, chip.size, chip.size);
}