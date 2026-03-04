import { Deal, Category } from './types';

export const CATEGORIES: Category[] = [
  'All Deals',
  'Tech',
  'Home',
  'Fashion',
  'Gaming',
  'Appliances',
  'Beauty'
];

export const DEALS: Deal[] = [
  {
    id: '1',
    title: 'Nordic Minimalist Quartz Wrist Watch with Leather Strap',
    price: 18.50,
    originalPrice: 45.00,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBUv1sbzpA-6oVsk_8Ficel5lbjd6EqAU-ZCcNQdKGcQgdSU7ZoxaVOf6-R1wQAuglGTqnl5fW8J8g5NRz_-WcAso3MZYLnAwlPKHlbWW6RaD4rBtVk4njxMHnX8b1_-985gj_ZRpctiI3qsuSsk5p62z2ubAibSsmovDNg-r5TEiO0lRcWi6b3-Y7mNDOBjL7hfrLYM71mSD74y6QiJz3dofLBMtrZ9M_1DKjGBuhmVm4NFyGddY4WS1NqCgFEV9aAChx6xALOhCA',
    category: 'Fashion',
    isFlashSale: true,
    isVerified: true
  },
  {
    id: '2',
    title: 'TWS Bluetooth 5.3 Wireless Earbuds with LED Display',
    price: 12.99,
    originalPrice: 29.99,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCvmxMQQ_GEGZGtWlPRkPxKUEBAXkSuPDZlz4i2-5Db9z6_Z940ZiGBH8wIR5f9RwtHG--tcq8E3udjdtxnXlW1Z8upzlGAMC0t548ykG6Db52k_kr-MXEq8swc1qYyfOiMR6J2oN9l0xTnTKwhmuQulbD_tPNpu9T3MdWbTHWGyMxJQ0YC7M4XOYPoG_hf36DuQ3L3thitDg5ryJixwpIl8vqACNzBJdPPa017ToCjpx1WfYIRQnlJj_gjvt1MRZeOv7mxr9Za8S0',
    category: 'Tech',
    isVerified: true,
    tag: 'Tech'
  },
  {
    id: '3',
    title: 'Premium Leather Classic Chronograph Watch',
    price: 45.00,
    originalPrice: 89.00,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDpvVwl7A10otEs3G1GGWLRbGTyMGz1UDCW9dBg7xx-3Q9pzV2-7PLgEbGSfD4EMYHE-WZpzkUDGvku5OaKxDR4tyQD_bFtLE4cHFqYXQp0NuiQsK-zHNrLGj2CToz6tmvknCGhJhzJ2YYNrvh3y2IjU3sDKiqvyeRtJA-zi3kXGRGRiikKDi4DpiL5tADO8gTf2gAnH00k0vnuQRBBOS0F38L7oTgVXFLp40wTtXkSKp9AYPFeClkk6dCbXVBFrghh1Q1vq2Et7r0',
    category: 'Fashion',
    isFlashSale: true,
    isLimitedStock: true
  },
  {
    id: '4',
    title: 'RGB Mechanical Gaming Keyboard - Hot Swappable',
    price: 34.50,
    originalPrice: 60.00,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDzM7xMAbe-gDTisRpK_rpmCABkOxyRR1RsPfGiGAK252HBctrGyOA0elgfJwVyPbWXEmLQYoqbb2MsASAGb_2fAuAuapT8HQQMLzANXrXo-ZxFEqH5KxZvtOCJRPoTpMjJHaFvzul_ZAU_Yu6kkz37qZQgkn5w4Lw3zwpIAeNXfunB9iaKD6neBBkPIMIeLm28L1ILVF0vSn1wK19kG0mDWEAMpygHBMETi4Dg7tg--6CCTLSV3Q3kmacntue98jyW16kXFyNegVg',
    category: 'Home',
    isVerified: true,
    tag: 'Home'
  },
  {
    id: '5',
    title: '65W GaN Fast Charger with 3 USB Ports',
    price: 15.99,
    originalPrice: 25.00,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAgNmehAaX9uQJGdwR-btyeGzoSEH62pTr7RLSvdhK4euHkb8Q2l-zUz1kygQ1cKKbsnZQ20hIi26H_aGf5LPXSSpKciT_o4V_LP7B2gfvaeZLqr3mchdx5CxqRcrlvDbve8sXzWTXHzasppjbi5Pg8FxYW5O3ZJe7JFmImfxFLcKy8b5dRQpCoVZCafMRIJtrpMHlb-WAXi4u3BwoRmTQ3JAfSYMKxuCiq_OTaEhJem6bGVRzqWTuWy-3Zvo1jqeSvR-dYy5WF9Pk',
    category: 'Tech',
    isVerified: true
  },
  {
    id: '6',
    title: 'Waterproof IPX7 Portable Bluetooth Speaker',
    price: 22.00,
    originalPrice: 49.99,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAixK_R1SHdKwNvskxWAwrawSe7RA_tCcSG3wPejUSq2Sh9rQ70bn8HmvcaFGeEZkiIbM_1lekfuNqVbUhxCyugLmTt0Q5eSH29ED52RtIedLED66lthZRZm3FOcPIbLqo-6RaKDSwt8eWGg6oBkCjdyNpK5qUSVvmGLyx_P2DErIYyJRyByJ7hFzJzq3BpBBvlPjF-MFUkbc4H37mf4whqIxRtK4HhkNzSQZqnJARcwkTGQvaiAoobxfTEeZbejRu41oPo0A0Zct8',
    category: 'Tech',
    isFlashSale: true,
    isEndingSoon: true
  },
  {
    id: '7',
    title: 'Ultralight Breathable Running Shoes - All Sizes',
    price: 28.90,
    originalPrice: 65.00,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAs8QTJQjZ_SebSbXjU0hjS5-LmFDmK1t2K0kQRTx2YxmC63QcccI-eWjELTcZz6T_NjYHX6OhfSDsN7J8psV6m6Fb6sE-BoipCnDpdOTDRsxtIkT1GsbUrRqJkH97Ma4Narq3qi7mlgFXoSB29nsRMx7pZr5Q7W9pOYSo8_ba5FJYL_EmwobPqq1jJNPfVgu8Z6wZHwEG-Wwr1IGoT5h1tDL1cIXFYvh6HE1_gofpt8HztMm6NHMdBwdXiauJXLfYz-UopzZVzOnE',
    category: 'Fashion',
    isVerified: true
  },
  {
    id: '8',
    title: '27-inch 165Hz Curved Gaming Monitor 2K QHD',
    price: 189.99,
    originalPrice: 299.00,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDBfAxh6-dqJFMsm-jV3yTitoxJwusR8Ng_vXHXUCPrBtJ3Yy2l77KUmOHuruwHWzpiH_tvDAydXGATz9klaptLSgiDO0cEFkitJSeVj1_iyuA5Tsl_b3mP2EU59CaGavl6H8oYEVL_YV9jQJIhGVdaypdg6kWaTIDWIYxTuM-FHyVYcYIldwPK23XmWdZVtSy62wnr9tC-FtazZ018-gvigm7POBUdhRYvSyeXvXwSrjDsN1Bk59clWXE0_9isTzsd7dlgM9NVJOw',
    category: 'Gaming',
    isHot: true,
    isVerified: true
  }
];

export const FEATURED_DEAL: Deal = {
  id: 'featured',
  title: 'Sony WH-1000XM5 Wireless Noise Cancelling Headphones',
  price: 299.00,
  originalPrice: 399.99,
  image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAONzC_13gp5FtbHTH-3Rfjhan2U5ivgdl52fd-yLA0-Uhbc1aQS52Hl0UN_qdQ_gq9_vUod1_xwNLzzVYRok2qkdikUByDQ4NpSU6d9RFdx8KnVI1p-UdBAUg4n593NJ_T5bvqCZWhFHp8sruCuI9CNfdFF0M__332dJx5bYKJJ3HQ2seh7MutHoU6VcOS1LMKfn_bwDTVfbiEcNqcR9hEgsN4WC8hHpc-gfqa_1ZM9581Yp2ROKY2-tSr6qlOIzgBb8xipzHf1ac',
  category: 'Tech',
  tag: 'Featured Deal'
};
