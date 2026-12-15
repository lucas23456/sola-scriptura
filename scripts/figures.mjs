// The paths follow the contours of the two 960 px Wikimedia Commons reproductions.
// Preserve the original pixels and export only the visible area for the site.
import { readFile,writeFile } from 'node:fs/promises'
import { chromium } from 'playwright'

const figures=[
  {file:'law',rect:[104,0,712,1090],outline:`
 M 273 89 Q 267 21 357 9 Q 458 -4 529 16 C 567 24 572 48 582 90 L624 282
 Q647 282 656 298 L674 322 L684 389 L704 405 Q734 412 735 435
 L756 448 L761 462 Q782 473 794 529 L779 566 L795 601 Q786 636 772 645
 Q752 742 706 857 L643 963 L594 1090 L258 1090 L197 838 Q169 739 153 676 L146 618
 Q137 611 139 600 Q127 583 141 553 Q125 535 143 516 L153 490 L166 479
 Q167 463 185 460 Q186 433 211 425 L245 382 Q262 367 274 331 L282 303
 L225 131 Q215 91 273 89 Z
 M323 382 L336 441 L461 438 C396 458 373 487 374 519 Q403 542 372 582
 L365 616 L330 615 Q318 602 273 594 L262 584 Q279 559 254 530 L268 492 L257 473
 L276 423 L307 405 Z
 M535 436 L641 431 L656 418 L667 444 Q647 475 693 513 L662 528 L679 550
 Q654 564 645 612 L614 632 L555 634 L526 601 Q525 569 548 549 Q562 501 535 436 Z`},
  {file:'evangelist',rect:[0,238,800,606],outline:`
 M0 523 Q48 511 125 536 L119 522 Q119 504 136 491 L126 455 Q110 450 103 431
 L73 402 Q67 391 79 397 L100 413 L105 408 L95 391 Q94 380 103 387 L110 396
 Q113 383 120 391 Q120 376 130 385 L135 366 L143 351 L146 356 L150 339 L155 343
 L167 335 L163 346 L157 350 L163 349 L155 363 L147 366 L154 366 L151 377
 L140 390 L136 392 L139 397 Q150 405 154 440 L175 465 Q191 458 211 469
 Q238 452 252 451 L270 429 Q269 420 277 415 Q273 403 290 398 L300 379
 Q280 378 287 357 Q268 338 286 320 Q274 295 302 289 Q294 271 315 271
 Q313 248 331 255 Q339 240 357 255 Q373 248 377 264 Q400 277 403 299
 Q414 311 409 324 Q424 333 420 364 L413 374 Q426 360 445 364
 Q486 349 518 368 Q544 372 563 407 L580 417 L600 452 L579 456 L598 469
 Q639 474 655 504 L655 534 L740 585 L785 619 L800 643 L800 844 L0 844 Z
 M186 482 L216 499 L231 573 L196 571 L174 559 L194 534 Z`},
]
const browser=await chromium.launch({channel:'chrome'})
try{
 const page=await browser.newPage()
 for(const figure of figures){
   const jpeg=await readFile('public/media/'+figure.file+'.jpg')
   const png=await page.evaluate(async({src,rect,outline})=>{
     const image=new Image()
     image.src=src
     await image.decode()
     const [x,y,w,h]=rect
     const canvas=document.createElement('canvas')
     canvas.width=w;canvas.height=h
     const ctx=canvas.getContext('2d')
     ctx.translate(-x,-y)
     ctx.clip(new Path2D(outline),'evenodd')
     ctx.drawImage(image,0,0)
     return canvas.toDataURL('image/png').split(',')[1]
   },{...figure,src:'data:image/jpeg;base64,'+jpeg.toString('base64')})
   await writeFile('public/media/'+figure.file+'.png',Buffer.from(png,'base64'))
 }
}finally{await browser.close()}

