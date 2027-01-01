import { useId, useRef } from "react";
import useCat from "../lib/useCat";

export function StretchingCat() {
  const id = useId();
  const ref = useRef(null);
  useCat(ref, "stretch");

  return (
    <svg ref={ref} data-cat="stretch" viewBox="0 0 1435 1015" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-fur-light`} gradientUnits="userSpaceOnUse" x1="0" y1="290" x2="0" y2="750">
          <stop offset="0" style={{ stopColor: "var(--c-top)" }} />
          <stop offset=".55" style={{ stopColor: "var(--c-mid)" }} />
          <stop offset="1" style={{ stopColor: "var(--c-low)" }} />
        </linearGradient>
        <linearGradient id={`${id}-tail-light`} gradientUnits="userSpaceOnUse" x1="0" y1="600" x2="0" y2="940">
          <stop offset="0" style={{ stopColor: "var(--c-t1)" }} />
          <stop offset="1" style={{ stopColor: "var(--c-t2)" }} />
        </linearGradient>
        <radialGradient id={`${id}-shade`}>
          <stop offset="0" stopColor="#26315E" stopOpacity=".42" />
          <stop offset="1" stopColor="#26315E" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}-set`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F9C35B" />
          <stop offset="1" stopColor="#EE7E5E" />
        </linearGradient>
      </defs>
      <g>
        <ellipse cx="840" cy="738" rx="450" ry="44" fill={`url(#${id}-shade)`} />
        <path data-n="tail" d="M1100 600 L1150 760" transform="translate(10 14)" fill="none" stroke="#26315E" strokeOpacity=".13" strokeWidth="108" strokeLinecap="round" strokeLinejoin="round" />
        <path data-n="tail" d="M1100 600 L1150 760" fill="none" stroke="var(--c-line)" strokeWidth="100" strokeLinecap="round" strokeLinejoin="round" />
        <path data-n="tail" d="M1100 600 L1150 760" fill="none" stroke={`url(#${id}-fur-light)`} strokeWidth="74" strokeLinecap="round" strokeLinejoin="round" />
        <g data-n="far">
          <path d="M690 560 C620 610 556 656 494 700" fill="none" stroke="var(--c-line)" strokeWidth="100" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M690 560 C620 610 556 656 494 700" fill="none" stroke="var(--c-low)" strokeWidth="74" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M470 694 C464 700 464 709 469 715 M493 706 C487 712 487 721 492 727" fill="none" stroke="var(--c-line)" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <g data-n="body">
          <path d="M730 480 C690 570 640 628 588 672 C548 684 544 742 588 748 C616 752 640 746 664 734 C736 700 812 694 890 672 C966 650 1030 612 1062 568 C1096 606 1112 652 1098 692 C1062 700 1064 744 1106 748 H1178 C1210 748 1226 726 1218 692 C1208 654 1202 612 1210 560 C1226 478 1216 384 1156 330 C1084 268 956 300 876 368 C820 416 762 420 730 480 Z" fill={`url(#${id}-fur-light)`} stroke="var(--c-line)" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M902 372 C972 312 1072 296 1132 342" fill="none" stroke="var(--c-hi)" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" strokeOpacity=".7" />
          <path d="M1062 568 C1036 532 1036 486 1062 448" fill="none" stroke="var(--c-line)" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M1112 714 C1105 720 1105 729 1110 736 M1142 716 C1135 722 1135 731 1140 738 M578 706 C571 712 571 721 576 728 M606 712 C599 718 599 727 604 734" fill="none" stroke="var(--c-line)" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <g transform="translate(-26 -96) rotate(9 680 510)">
          <g data-n="head">
            <path d="M470 500 C445 450 430 392 431 360 C432 341 448 341 470 343 C510 348 545 364 566 382 C610 353 660 346 704 353 C726 318 760 282 793 269 C813 263 825 285 832 310 C845 350 852 390 850 424 C880 460 890 510 880 550 C864 620 780 656 690 666 C600 673 510 652 483 602 C465 570 463 530 470 500 Z" fill={`url(#${id}-fur-light)`} stroke="var(--c-line)" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M449 362 C482 368 512 386 532 408 L508 422 L512 432 L498 446 L501 458 L487 486 C465 450 449 402 449 362 Z M802 288 C822 322 837 372 836 418 L822 398 L816 402 L800 380 L793 386 L780 372 L757 370 C766 336 782 307 802 288 Z" fill="var(--c-ear)" />
            <path d="M588 389 C622 370 662 364 700 369" fill="none" stroke="var(--c-hi)" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" strokeOpacity=".7" />
            <path d="M538 574 C545 540 588 534 604 562 M710 546 C718 510 768 502 786 530" fill="none" stroke="var(--c-line)" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" />
            <g data-n="yawn">
              <path d="M668 596 C692 592 704 606 703 628 C701 652 688 662 674 662 C656 662 642 652 640 632 C638 610 648 599 668 596 Z" fill="var(--c-mouth)" stroke="var(--c-line)" strokeWidth="9" strokeLinejoin="round" />
              <path d="M649 645 C656 630 688 626 697 640 C691 652 684 656 674 656 C662 656 654 652 649 645 Z" fill="var(--c-tongue)" />
            </g>
            <path d="M646 575 C654 567 675 564 685 568 C685 580 676 592 668 594 C658 592 648 585 646 575 Z" fill="var(--c-nose)" />
            <path d="M502 588 L420 606 M507 618 L445 652 M836 528 C862 515 900 512 930 518 M836 558 C870 556 900 565 920 575" fill="none" stroke="var(--c-line)" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </g>
        <g transform="translate(236 290)">
          <circle r="46" fill="var(--c-gold)" />
          <g data-n="rays" stroke="var(--c-gold)" strokeWidth="12" strokeLinecap="round">
            <path d="M0 -68 V-90" transform="rotate(0)" />
            <path d="M0 -68 V-90" transform="rotate(45)" />
            <path d="M0 -68 V-90" transform="rotate(90)" />
            <path d="M0 -68 V-90" transform="rotate(135)" />
            <path d="M0 -68 V-90" transform="rotate(180)" />
            <path d="M0 -68 V-90" transform="rotate(225)" />
            <path d="M0 -68 V-90" transform="rotate(270)" />
            <path d="M0 -68 V-90" transform="rotate(315)" />
          </g>
        </g>
      </g>
    </svg>
  );
}

export function SleepingCat() {
  const id = useId();
  const ref = useRef(null);
  useCat(ref, "sleep");

  return (
    <svg ref={ref} data-cat="sleep" viewBox="0 0 1435 1015" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-fur-dark`} gradientUnits="userSpaceOnUse" x1="0" y1="290" x2="0" y2="750">
          <stop offset="0" style={{ stopColor: "var(--c-top)" }} />
          <stop offset=".55" style={{ stopColor: "var(--c-mid)" }} />
          <stop offset="1" style={{ stopColor: "var(--c-low)" }} />
        </linearGradient>
        <linearGradient id={`${id}-tail-dark`} gradientUnits="userSpaceOnUse" x1="0" y1="600" x2="0" y2="940">
          <stop offset="0" style={{ stopColor: "var(--c-t1)" }} />
          <stop offset="1" style={{ stopColor: "var(--c-t2)" }} />
        </linearGradient>
        <radialGradient id={`${id}-shade`}>
          <stop offset="0" stopColor="#26315E" stopOpacity=".42" />
          <stop offset="1" stopColor="#26315E" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}-set`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F9C35B" />
          <stop offset="1" stopColor="#EE7E5E" />
        </linearGradient>
      </defs>
      <g>
        <ellipse cx="820" cy="738" rx="430" ry="44" fill={`url(#${id}-shade)`} />
        <path data-n="tail" d="M1100 600 L1150 760" transform="translate(10 14)" fill="none" stroke="#26315E" strokeOpacity=".13" strokeWidth="108" strokeLinecap="round" strokeLinejoin="round" />
        <path data-n="tail" d="M1100 600 L1150 760" fill="none" stroke="var(--c-line)" strokeWidth="100" strokeLinecap="round" strokeLinejoin="round" />
        <path data-n="tail" d="M1100 600 L1150 760" fill="none" stroke={`url(#${id}-tail-dark)`} strokeWidth="74" strokeLinecap="round" strokeLinejoin="round" />
        <g data-n="body">
          <path d="M690 735 C680 560 750 445 850 420 C900 391 958 382 1010 386 C1110 397 1172 468 1192 560 C1208 640 1186 718 1108 727 H930 C860 740 800 737 690 735 Z" fill={`url(#${id}-fur-dark)`} stroke="var(--c-line)" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M892 418 C930 402 975 397 1010 402 C1062 408 1108 436 1138 476" fill="none" stroke="var(--c-hi)" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" strokeOpacity=".7" />
          <path d="M1050 508 C982 512 950 560 957 610 C962 640 975 656 996 666" fill="none" stroke="var(--c-line)" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M1040 527 C1000 532 974 566 975 604" fill="none" stroke="var(--c-hi)" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" strokeOpacity=".45" />
        </g>
        <path d="M1000 667 C950 650 912 674 915 700 C918 722 935 728 960 728 H1080" fill={`url(#${id}-fur-dark)`} stroke="var(--c-line)" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M941 688 C932 694 931 704 935 711" fill="none" stroke="var(--c-line)" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M860 610 C800 645 700 650 670 690 C655 716 680 743 722 744 C792 746 872 735 916 690" fill={`url(#${id}-fur-dark)`} stroke="var(--c-line)" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M700 703 C691 709 690 719 694 727 M727 706 C719 712 718 721 722 729" fill="none" stroke="var(--c-line)" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M495 640 C489 690 498 714 520 725 C560 742 610 742 640 728 C662 712 652 660 610 640 Z" fill={`url(#${id}-fur-dark)`} stroke="var(--c-line)" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M612 706 C619 711 621 718 618 726 M634 696 C642 702 645 710 642 718" fill="none" stroke="var(--c-line)" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
        <g>
          <g data-n="head">
            <path d="M470 500 C445 450 430 392 431 360 C432 341 448 341 470 343 C510 348 545 364 566 382 C610 353 660 346 704 353 C726 318 760 282 793 269 C813 263 825 285 832 310 C845 350 852 390 850 424 C880 460 890 510 880 550 C864 620 780 656 690 666 C600 673 510 652 483 602 C465 570 463 530 470 500 Z" fill={`url(#${id}-fur-dark)`} stroke="var(--c-line)" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M449 362 C482 368 512 386 532 408 L508 422 L512 432 L498 446 L501 458 L487 486 C465 450 449 402 449 362 Z M802 288 C822 322 837 372 836 418 L822 398 L816 402 L800 380 L793 386 L780 372 L757 370 C766 336 782 307 802 288 Z" fill="var(--c-ear)" />
            <path d="M588 389 C622 370 662 364 700 369" fill="none" stroke="var(--c-hi)" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" strokeOpacity=".7" />
            <path d="M540 566 C552 590 594 590 607 558 M712 537 C733 560 775 552 787 514" fill="none" stroke="var(--c-line)" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M629 606 C638 628 668 626 672 598 C682 621 712 616 717 590" fill="none" stroke="var(--c-line)" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M646 575 C654 567 675 564 685 568 C685 580 676 592 668 594 C658 592 648 585 646 575 Z" fill="var(--c-nose)" />
            <path d="M502 588 L420 606 M507 618 L445 652 M836 528 C862 515 900 512 930 518 M836 558 C870 556 900 565 920 575" fill="none" stroke="var(--c-line)" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </g>
        <path data-n="z" data-of="3" d="M-34 -38 H34 L-34 38 H34" transform="translate(300 420) scale(0.75)" fill="none" stroke="#fff" strokeWidth="22" strokeLinecap="round" strokeLinejoin="round" />
        <path data-n="z" data-of="3" d="M-34 -38 H34 L-34 38 H34" transform="translate(255 306) scale(1)" fill="none" stroke="#fff" strokeWidth="22" strokeLinecap="round" strokeLinejoin="round" />
        <path data-n="z" data-of="3" d="M-34 -38 H34 L-34 38 H34" transform="translate(352 156) scale(1.2)" fill="none" stroke="#fff" strokeWidth="22" strokeLinecap="round" strokeLinejoin="round" />
        <g data-n="float" data-x="1180" data-y="240" transform="translate(1180 240)">
          <path d="M-8 -66 C52 -52 72 14 32 56 C0 88 -52 84 -76 50 C-30 58 10 30 14 -10 C16 -32 8 -52 -8 -66 Z" fill="var(--c-gold)" />
        </g>
        <g transform="translate(1050 180) scale(0.55)">
          <path data-n="star" d="M0 -40 C5 -10 10 -5 34 0 C10 5 5 10 0 40 C-5 10 -10 5 -34 0 C-10 -5 -5 -10 0 -40 Z" fill="var(--c-gold)" />
        </g>
        <g transform="translate(1270 370) scale(0.62)">
          <path data-n="star" d="M0 -40 C5 -10 10 -5 34 0 C10 5 5 10 0 40 C-5 10 -10 5 -34 0 C-10 -5 -5 -10 0 -40 Z" fill="var(--c-gold)" />
        </g>
      </g>
    </svg>
  );
}

export function LoafingCat() {
  const id = useId();
  const ref = useRef(null);
  useCat(ref, "loaf");

  return (
    <svg ref={ref} data-cat="loaf" viewBox="0 0 1435 1015" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-fur`} gradientUnits="userSpaceOnUse" x1="0" y1="290" x2="0" y2="750">
          <stop offset="0" style={{ stopColor: "var(--c-top)" }} />
          <stop offset=".55" style={{ stopColor: "var(--c-mid)" }} />
          <stop offset="1" style={{ stopColor: "var(--c-low)" }} />
        </linearGradient>
        <linearGradient id={`${id}-tail`} gradientUnits="userSpaceOnUse" x1="0" y1="600" x2="0" y2="940">
          <stop offset="0" style={{ stopColor: "var(--c-t1)" }} />
          <stop offset="1" style={{ stopColor: "var(--c-t2)" }} />
        </linearGradient>
        <radialGradient id={`${id}-shade`}>
          <stop offset="0" stopColor="#26315E" stopOpacity=".42" />
          <stop offset="1" stopColor="#26315E" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}-set`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F9C35B" />
          <stop offset="1" stopColor="#EE7E5E" />
        </linearGradient>
      </defs>
      <g>
        <ellipse cx="820" cy="738" rx="430" ry="44" fill={`url(#${id}-shade)`} />
        <path data-n="tail" d="M1100 600 L1150 760" transform="translate(10 14)" fill="none" stroke="#26315E" strokeOpacity=".13" strokeWidth="108" strokeLinecap="round" strokeLinejoin="round" />
        <path data-n="tail" d="M1100 600 L1150 760" fill="none" stroke="var(--c-line)" strokeWidth="100" strokeLinecap="round" strokeLinejoin="round" />
        <path data-n="tail" d="M1100 600 L1150 760" fill="none" stroke={`url(#${id}-tail)`} strokeWidth="74" strokeLinecap="round" strokeLinejoin="round" />
        <g data-n="body">
          <path d="M690 735 C680 560 750 445 850 420 C900 391 958 382 1010 386 C1110 397 1172 468 1192 560 C1208 640 1186 718 1108 727 H930 C860 740 800 737 690 735 Z" fill={`url(#${id}-fur)`} stroke="var(--c-line)" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M892 418 C930 402 975 397 1010 402 C1062 408 1108 436 1138 476" fill="none" stroke="var(--c-hi)" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" strokeOpacity=".7" />
          <path d="M1050 508 C982 512 950 560 957 610 C962 640 975 656 996 666" fill="none" stroke="var(--c-line)" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M1040 527 C1000 532 974 566 975 604" fill="none" stroke="var(--c-hi)" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" strokeOpacity=".45" />
        </g>
        <path d="M1000 667 C950 650 912 674 915 700 C918 722 935 728 960 728 H1080" fill={`url(#${id}-fur)`} stroke="var(--c-line)" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M941 688 C932 694 931 704 935 711" fill="none" stroke="var(--c-line)" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
        <g data-n="chest">
          <path d="M505 700 C488 640 500 560 560 520 H880 L896 722 H545 C520 735 510 722 505 700 Z" fill={`url(#${id}-fur)`} />
          <path d="M508 700 C488 640 500 560 560 520" fill="none" stroke="var(--c-line)" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <path d="M860 610 C800 645 700 650 670 690 C655 716 680 743 722 744 C792 746 872 735 916 690" fill={`url(#${id}-fur)`} stroke="var(--c-line)" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M700 703 C691 709 690 719 694 727 M727 706 C719 712 718 721 722 729" fill="none" stroke="var(--c-line)" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M498 690 C498 650 542 640 590 646 C642 654 668 692 644 726 C610 742 560 742 522 728 C506 721 498 706 498 690 Z" fill={`url(#${id}-fur)`} stroke="var(--c-line)" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M612 706 C619 711 621 718 618 726 M634 696 C642 702 645 710 642 718" fill="none" stroke="var(--c-line)" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
        <g transform="translate(0 -76) rotate(10 680 510)">
          <g data-n="head">
            <path d="M470 500 C445 450 430 392 431 360 C432 341 448 341 470 343 C510 348 545 364 566 382 C610 353 660 346 704 353 C726 318 760 282 793 269 C813 263 825 285 832 310 C845 350 852 390 850 424 C880 460 890 510 880 550 C864 620 780 656 690 666 C600 673 510 652 483 602 C465 570 463 530 470 500 Z" fill={`url(#${id}-fur)`} stroke="var(--c-line)" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M449 362 C482 368 512 386 532 408 L508 422 L512 432 L498 446 L501 458 L487 486 C465 450 449 402 449 362 Z M802 288 C822 322 837 372 836 418 L822 398 L816 402 L800 380 L793 386 L780 372 L757 370 C766 336 782 307 802 288 Z" fill="var(--c-ear)" />
            <path d="M588 389 C622 370 662 364 700 369" fill="none" stroke="var(--c-hi)" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" strokeOpacity=".7" />
            <g transform="rotate(-9 573 556)">
              <g data-n="lid" data-y="556">
                <path d="M544 556 H602 C601 586 585 594 573 594 C561 594 545 586 544 556 Z" fill="var(--c-eye)" stroke="var(--c-line)" strokeWidth="8" strokeLinejoin="round" />
                <path d="M557 556 H589 C588 578 580 584 573 584 C566 584 558 578 557 556 Z" fill="var(--c-pupil)" />
                <circle cx="582" cy="566" r="6" fill="#fff" />
              </g>
              <path d="M537 556 H609" fill="none" stroke="var(--c-line)" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" />
            </g>
            <g transform="rotate(-9 750 527)">
              <g data-n="lid" data-y="527">
                <path d="M721 527 H779 C778 557 762 565 750 565 C738 565 722 557 721 527 Z" fill="var(--c-eye)" stroke="var(--c-line)" strokeWidth="8" strokeLinejoin="round" />
                <path d="M734 527 H766 C765 549 757 555 750 555 C743 555 735 549 734 527 Z" fill="var(--c-pupil)" />
                <circle cx="759" cy="537" r="6" fill="#fff" />
              </g>
              <path d="M714 527 H786" fill="none" stroke="var(--c-line)" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" />
            </g>
            <path d="M629 606 C638 628 668 626 672 598 C682 621 712 616 717 590" fill="none" stroke="var(--c-line)" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M646 575 C654 567 675 564 685 568 C685 580 676 592 668 594 C658 592 648 585 646 575 Z" fill="var(--c-nose)" />
            <path d="M502 588 L420 606 M507 618 L445 652 M836 528 C862 515 900 512 930 518 M836 558 C870 556 900 565 920 575" fill="none" stroke="var(--c-line)" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </g>
        <g data-n="float" data-x="1190" data-y="250" transform="translate(1190 250)">
          <path d="M-60 0 A60 60 0 0 1 60 0 Z" fill={`url(#${id}-set)`} />
          <g stroke="var(--c-dusk)" strokeWidth="10" strokeLinecap="round">
            <path d="M-88 20 H88" />
            <path d="M-58 44 H58" />
            <path d="M-28 68 H28" />
          </g>
        </g>
      </g>
    </svg>
  );
}
