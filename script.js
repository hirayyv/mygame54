const config = {
  type: Phaser.AUTO,
  width: window.innerWidth,
  height: window.innerHeight,
  physics: { default: 'arcade', arcade: { gravity: { y: 500 } } },
  scene: { preload: preload, create: create, update: update }
};

let player, platforms, goal, message, playerName;
let leftDown = false, rightDown = false, jumpDown = false;
let winMusic;

const game = new Phaser.Game(config);

function preload() {
  this.load.image('player', 'https://labs.phaser.io/assets/sprites/phaser-dude.png');
  this.load.image('platform', 'https://labs.phaser.io/assets/sprites/platform.png');
  this.load.image('goal', 'https://i.postimg.cc/3x3b3tQv/hira.png');
  this.load.audio('win', 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3'); // kazanma müziği
}

function create() {
  // Platformlar
  platforms = this.physics.add.staticGroup();
  platforms.create(config.width/2, config.height - 20, 'platform').setScale(2).refreshBody();
  platforms.create(config.width*0.75, config.height*0.6, 'platform');
  platforms.create(config.width*0.25, config.height*0.45, 'platform');
  platforms.create(config.width/2, config.height*0.3, 'platform');

  // Ekstra platform Hira için
  platforms.create(config.width - 150, config.height - 80, 'platform');

  // Oyuncu
  player = this.physics.add.sprite(100, config.height - 100, 'player');
  player.setCollideWorldBounds(true);

  // Oyuncu adı
  playerName = this.add.text(player.x - 20, player.y - 50, "Yiğit", { fontSize: '20px', fill: '#fff' });

  // Ödül (Hira karakteri)
  goal = this.physics.add.staticSprite(config.width - 150, config.height - 120, 'goal');
  goal.setScale(1); // Daha büyük ve görünür

  // Müzik
  winMusic = this.sound.add('win');

  // Çarpışmalar
  this.physics.add.collider(player, platforms);
  this.physics.add.overlap(player, goal, reachGoal, null, this);

  // Klavye (PC)
  cursors = this.input.keyboard.createCursorKeys();

  // Mesaj
  message = this.add.text(config.width*0.25, 50, '', { fontSize: '24px', fill: '#fff' });

  // Dokunmatik butonlar (telefon)
  leftButton = this.add.rectangle(50, config.height - 50, 80, 80, 0x0000ff, 0.5).setInteractive();
  leftButton.on('pointerdown', () => { leftDown = true; });
  leftButton.on('pointerup', () => { leftDown = false; });

  rightButton = this.add.rectangle(150, config.height - 50, 80, 80, 0x00ff00, 0.5).setInteractive();
  rightButton.on('pointerdown', () => { rightDown = true; });
  rightButton.on('pointerup', () => { rightDown = false; });

  jumpButton = this.add.rectangle(config.width - 100, config.height - 50, 80, 80, 0xff0000, 0.5).setInteractive();
  jumpButton.on('pointerdown', () => { jumpDown = true; });
  jumpButton.on('pointerup', () => { jumpDown = false; });
}

function update() {
  // PC hareketi
  if (cursors.left.isDown) player.setVelocityX(-200);
  else if (cursors.right.isDown) player.setVelocityX(200);
  else player.setVelocityX(0);

  if (cursors.up.isDown && player.body.touching.down) player.setVelocityY(-350);

  // Dokunmatik hareket
  if (leftDown) player.setVelocityX(-200);
  else if (rightDown) player.setVelocityX(200);

  if (!leftDown && !rightDown && !cursors.left.isDown && !cursors.right.isDown) player.setVelocityX(0);

  if (jumpDown && player.body.touching.down) player.setVelocityY(-350);

  // Karakter adı ekranda takip etsin
  playerName.x = player.x - 20;
  playerName.y = player.y - 50;
}

function reachGoal(player, goal) {
  message.setText("Tebrikler! Hira seni bekliyor ⭐");
  winMusic.play(); // müzik çalıyor
}
