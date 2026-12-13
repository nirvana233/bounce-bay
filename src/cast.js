// Outfit palette: fur, undercoat, chocolate, lining, cheeks, scarf, goggles, ears
export const skins=[
 {name:'橘汽小狸',kind:'tanuki',fur:0xff6923,light:0xffa43c,tip:0x743337,milk:0xfff4d9,pink:0xff8372,scarf:0x0bc6fe,trim:0x0964cc,gold:0xffcf19,bg:'#ffac40',cost:0},
 {name:'蜜桃兔兔',kind:'bun',fur:0xff7aa3,light:0xffb2c0,tip:0xca3c72,milk:0xfff8ed,pink:0xff7190,scarf:0xb177ff,trim:0x783ee4,gold:0xffd22b,bg:'#ff92c0',cost:0},
 {name:'薄荷小熊',kind:'bear',fur:0x26d5bd,light:0x75f5d5,tip:0x157489,milk:0xf8fff8,pink:0xff9494,scarf:0xffc51d,trim:0xff6635,gold:0xf95875,bg:'#2fd4c1',cost:0},
 {name:'葡萄猫猫',kind:'cat',fur:0x8c66ec,light:0xcd9bff,tip:0x432481,milk:0xffedf7,pink:0xff82ba,scarf:0xfb47a9,trim:0xae2386,gold:0xffe138,bg:'#ba93ff',cost:60},
 {name:'柠檬熊仔',kind:'bear',fur:0xffc723,light:0xffe452,tip:0x904540,milk:0xfffade,pink:0xff9478,scarf:0x27db99,trim:0x069689,gold:0xff7946,bg:'#ffc547',cost:85},
 {name:'海盐小狸',kind:'tanuki',fur:0x298ceb,light:0x42e2ff,tip:0x193583,milk:0xe6faff,pink:0xff9d99,scarf:0xff6552,trim:0xc51c39,gold:0xffe032,bg:'#55bafa',cost:110},
 {name:'奶糖兔兔',kind:'bun',fur:0xfff4eb,light:0xfffbfc,tip:0xec92b4,milk:0xffffff,pink:0xff8299,scarf:0x06caff,trim:0x3a52db,gold:0xfcbd19,bg:'#febdd6',cost:140},
 {name:'星夜喵',kind:'cat',fur:0x383269,light:0x6e5caa,tip:0x23204f,milk:0xfef8ed,pink:0xfa7499,scarf:0x9b71ff,trim:0x5b3fa8,gold:0xffbc1c,bg:'#7666d2',cost:180}
]
export const pickSkin=i=>skins[i]||skins[0]
