import { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import { DESIGN_IMAGES, PRODUCTS, RouteId, AccountTab } from '../data/catalog';

export interface BagItem {
  key: string; // productId + size + shade
  productId: string;
  name: string;
  line: string;
  subcategory: string;
  price: number;
  qty: number;
  image: string;
  variantLabel: string;
}

export interface SavedAddress {
  id: string;
  label: string;
  recipient: string;
  street: string;
  cityStateZip: string;
  isDefault?: boolean;
}

export interface OrderRecord {
  id: string;
  placedAt: string;
  status: 'In Transit' | 'Preparing Shipment' | 'Delivered';
  tracking: string;
  estimatedArrival: string;
  total: number;
  summaryTitle: string;
  itemCount: number;
  image: string;
  shippingAddress: string;
  paymentMethod: string;
}

export interface ReturnRequest {
  id: string;
  orderId: string;
  reason: string;
  createdAt: string;
}

interface PersistedState {
  bag: BagItem[];
  selectedSamples: string[];
  giftWrap: boolean;
  promoCode: string | null;
  wishlistIds: string[];
  addresses: SavedAddress[];
  orders: OrderRecord[];
  returns: ReturnRequest[];
}

const STORAGE_KEY = 'aurelia_store_state_v1';

const DEFAULT_STATE: PersistedState = {
  bag: [
    {
      key: 'radiance-serum::30ml / 1.0 fl oz::',
      productId: 'radiance-serum',
      name: 'The Radiance Serum',
      line: 'AURELIA SKIN',
      subcategory: 'Face Serum',
      price: 78,
      qty: 1,
      image: DESIGN_IMAGES.serum,
      variantLabel: 'Size: 30 ml / 1.0 fl oz',
    },
    {
      key: 'signature-lip::3.5g / 0.12 oz::Velvet Plum',
      productId: 'signature-lip',
      name: 'The Signature Lip',
      line: 'AURELIA COLOUR',
      subcategory: 'Lipstick · Satin Matte',
      price: 42,
      qty: 1,
      image: DESIGN_IMAGES.lipstick,
      variantLabel: 'Shade: Velvet Plum · 3.5 g',
    },
    {
      key: 'cloud-cream::50ml / 1.7 fl oz::',
      productId: 'cloud-cream',
      name: 'The Cloud Cream',
      line: 'AURELIA SKIN',
      subcategory: 'Face Moisturiser',
      price: 64,
      qty: 1,
      image: DESIGN_IMAGES.cream,
      variantLabel: 'Size: 50 ml / 1.7 fl oz',
    },
  ],
  selectedSamples: ['sample-cleanser', 'sample-serum'],
  giftWrap: true,
  promoCode: null,
  wishlistIds: ['flush-blush', 'purifying-cleanser', 'glass-gloss'],
  addresses: [
    {
      id: 'addr-ny',
      label: 'New York Residence',
      recipient: 'Camille Laurent',
      street: '418 Mercer Street, Apt 6B',
      cityStateZip: 'New York, NY 10013',
      isDefault: true,
    },
    {
      id: 'addr-paris',
      label: 'Paris Pied-à-Terre',
      recipient: 'Camille Laurent',
      street: '14 Rue Saint-Honoré',
      cityStateZip: '75001 Paris, France',
    },
  ],
  orders: [
    {
      id: '#AUR-2026-8419',
      placedAt: 'Dec 21, 2026',
      status: 'In Transit',
      tracking: '1Z999AA10123456784',
      estimatedArrival: 'Arriving Dec 24',
      total: 198.72,
      summaryTitle: 'The Radiance Serum + 2 more items',
      itemCount: 3,
      image: DESIGN_IMAGES.serum,
      shippingAddress: '418 Mercer Street, Apt 6B, New York, NY 10013',
      paymentMethod: 'Card ending in 8841',
    },
    {
      id: '#AUR-2026-7102',
      placedAt: 'Nov 12, 2026',
      status: 'Delivered',
      tracking: 'Delivered Nov 16, 2026',
      estimatedArrival: 'Delivered',
      total: 62,
      summaryTitle: 'The Eye Edit (Evening Plum)',
      itemCount: 1,
      image: DESIGN_IMAGES.palette,
      shippingAddress: '418 Mercer Street, Apt 6B, New York, NY 10013',
      paymentMethod: 'Card ending in 8841',
    },
  ],
  returns: [],
};

function loadState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    return {
      ...DEFAULT_STATE,
      ...parsed,
    };
  } catch {
    return DEFAULT_STATE;
  }
}

interface StoreContextValue {
  route: RouteId;
  activeProductId: string;
  activeAccountTab: AccountTab;
  navigate: (route: RouteId, opts?: { productId?: string; accountTab?: AccountTab; scrollToId?: string }) => void;

  bag: BagItem[];
  bagCount: number;
  subtotal: number;
  discountRate: number;
  discountAmount: number;
  promoCode: string | null;
  shippingCost: number;
  taxAmount: number;
  estimatedTotal: number;
  selectedSamples: string[];
  giftWrap: boolean;

  addToBag: (productId: string, opts?: { size?: string; price?: number; shade?: string; qty?: number }) => void;
  updateBagQty: (key: string, delta: number) => void;
  removeFromBag: (key: string) => void;
  saveBagItemForLater: (key: string) => void;
  toggleSample: (sampleId: string) => boolean;
  setGiftWrap: (val: boolean) => void;
  applyPromoCode: (code: string) => { ok: boolean; message: string };
  clearPromoCode: () => void;

  wishlistIds: string[];
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;

  addresses: SavedAddress[];
  addAddress: (addr: Omit<SavedAddress, 'id'>) => void;

  orders: OrderRecord[];
  placeOrder: (details: {
    shippingAddress: string;
    shippingCost: number;
    paymentMethod: string;
    email: string;
  }) => OrderRecord;

  returns: ReturnRequest[];
  submitReturn: (orderId: string, reason: string) => ReturnRequest;

  searchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
  toastMessage: string | null;
  showToast: (msg: string) => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<PersistedState>(loadState);
  const [route, setRoute] = useState<RouteId>('home');
  const [activeProductId, setActiveProductId] = useState<string>('purifying-cleanser');
  const [activeAccountTab, setActiveAccountTab] = useState<AccountTab>('overview');
  const [searchOpen, setSearchOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage quota errors
    }
  }, [state]);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const navigate = useCallback(
    (nextRoute: RouteId, opts?: { productId?: string; accountTab?: AccountTab; scrollToId?: string }) => {
      if (opts?.productId) setActiveProductId(opts.productId);
      if (opts?.accountTab) setActiveAccountTab(opts.accountTab);
      setRoute(nextRoute);
      setSearchOpen(false);
      if (opts?.scrollToId) {
        window.setTimeout(() => {
          const el = document.getElementById(opts.scrollToId!);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 60);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    []
  );

  const addToBag = useCallback(
    (productId: string, opts?: { size?: string; price?: number; shade?: string; qty?: number }) => {
      const product = PRODUCTS.find((p) => p.id === productId);
      if (!product) return;
      const size = opts?.size || product.defaultSize;
      const sizeObj = product.sizes.find((s) => s.label === size);
      const price = opts?.price ?? sizeObj?.price ?? product.price;
      const shade = opts?.shade ?? product.shades?.[0]?.name ?? '';
      const qty = Math.max(1, opts?.qty ?? 1);
      const key = `${product.id}::${size}::${shade}`;
      const variantLabel = shade ? `Shade: ${shade} · ${size}` : `Size: ${size}`;

      setState((prev) => {
        const existing = prev.bag.find((item) => item.key === key);
        const bag = existing
          ? prev.bag.map((item) => (item.key === key ? { ...item, qty: item.qty + qty } : item))
          : [
              ...prev.bag,
              {
                key,
                productId: product.id,
                name: product.name,
                line: product.line,
                subcategory: product.subcategory,
                price,
                qty,
                image: product.image,
                variantLabel,
              },
            ];
        return { ...prev, bag };
      });
      showToast(`${product.name} added to your Shopping Bag.`);
    },
    [showToast]
  );

  const updateBagQty = useCallback((key: string, delta: number) => {
    setState((prev) => ({
      ...prev,
      bag: prev.bag
        .map((item) => (item.key === key ? { ...item, qty: Math.max(1, item.qty + delta) } : item)),
    }));
  }, []);

  const removeFromBag = useCallback(
    (key: string) => {
      setState((prev) => ({
        ...prev,
        bag: prev.bag.filter((item) => item.key !== key),
      }));
      showToast('Item removed from your Shopping Bag.');
    },
    [showToast]
  );

  const saveBagItemForLater = useCallback(
    (key: string) => {
      setState((prev) => {
        const target = prev.bag.find((item) => item.key === key);
        if (!target) return prev;
        const wishlistIds = prev.wishlistIds.includes(target.productId)
          ? prev.wishlistIds
          : [target.productId, ...prev.wishlistIds];
        return {
          ...prev,
          bag: prev.bag.filter((item) => item.key !== key),
          wishlistIds,
        };
      });
      showToast('Saved to your Wishlist.');
    },
    [showToast]
  );

  const toggleSample = useCallback(
    (sampleId: string) => {
      let allowed = true;
      setState((prev) => {
        const isSelected = prev.selectedSamples.includes(sampleId);
        if (isSelected) {
          return {
            ...prev,
            selectedSamples: prev.selectedSamples.filter((id) => id !== sampleId),
          };
        }
        if (prev.selectedSamples.length >= 2) {
          allowed = false;
          return prev;
        }
        return {
          ...prev,
          selectedSamples: [...prev.selectedSamples, sampleId],
        };
      });
      if (!allowed) showToast('You may select up to 2 complimentary samples.');
      return allowed;
    },
    [showToast]
  );

  const setGiftWrap = useCallback((val: boolean) => {
    setState((prev) => ({ ...prev, giftWrap: val }));
  }, []);

  const applyPromoCode = useCallback((rawCode: string) => {
    const code = rawCode.trim().toUpperCase();
    if (code === 'AURELIA15' || code === 'VELVET10') {
      setState((prev) => ({ ...prev, promoCode: code }));
      return {
        ok: true,
        message: `Code ${code} applied (${code === 'AURELIA15' ? '15%' : '10%'} off).`,
      };
    }
    return {
      ok: false,
      message: 'Code not recognized. Try AURELIA15 for 15% off.',
    };
  }, []);

  const clearPromoCode = useCallback(() => {
    setState((prev) => ({ ...prev, promoCode: null }));
  }, []);

  const toggleWishlist = useCallback(
    (productId: string) => {
      const product = PRODUCTS.find((p) => p.id === productId);
      setState((prev) => {
        const exists = prev.wishlistIds.includes(productId);
        showToast(
          exists
            ? `${product?.name ?? 'Item'} removed from Wishlist.`
            : `${product?.name ?? 'Item'} saved to Wishlist.`
        );
        return {
          ...prev,
          wishlistIds: exists
            ? prev.wishlistIds.filter((id) => id !== productId)
            : [productId, ...prev.wishlistIds],
        };
      });
    },
    [showToast]
  );

  const isWishlisted = useCallback(
    (productId: string) => state.wishlistIds.includes(productId),
    [state.wishlistIds]
  );

  const addAddress = useCallback(
    (addr: Omit<SavedAddress, 'id'>) => {
      const id = `addr-${Date.now()}`;
      setState((prev) => ({
        ...prev,
        addresses: [...prev.addresses, { ...addr, id }],
      }));
      showToast(`${addr.label} saved to your addresses.`);
    },
    [showToast]
  );

  const bagCount = state.bag.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = state.bag.reduce((sum, item) => sum + item.price * item.qty, 0);
  const discountRate = state.promoCode === 'AURELIA15' ? 0.15 : state.promoCode === 'VELVET10' ? 0.1 : 0;
  const discountAmount = subtotal * discountRate;
  const afterDiscount = subtotal - discountAmount;
  const shippingCost = subtotal === 0 ? 0 : afterDiscount >= 95 ? 0 : 12;
  const taxAmount = afterDiscount * 0.08;
  const estimatedTotal = afterDiscount + shippingCost + taxAmount;

  const placeOrder = useCallback(
    (details: { shippingAddress: string; shippingCost: number; paymentMethod: string; email: string }) => {
      const num = Math.floor(1000 + Math.random() * 8999);
      const orderId = `#AUR-2026-${num}`;
      const count = state.bag.reduce((s, i) => s + i.qty, 0);
      const first = state.bag[0];
      const summaryTitle = first
        ? count > 1
          ? `${first.name} + ${count - 1} more item${count - 1 > 1 ? 's' : ''}`
          : first.name
        : 'AURELIA Ritual Order';
      const total = Math.max(0, subtotal - discountAmount) * 1.08 + details.shippingCost;

      const record: OrderRecord = {
        id: orderId,
        placedAt: 'Today · Dec 20, 2026',
        status: 'Preparing Shipment',
        tracking: `1Z999AA10${num}5678`,
        estimatedArrival: details.shippingCost > 0 ? 'Dec 22 – Dec 23, 2026' : 'Dec 24 – Dec 26, 2026',
        total,
        summaryTitle,
        itemCount: count,
        image: first?.image || DESIGN_IMAGES.serum,
        shippingAddress: details.shippingAddress,
        paymentMethod: details.paymentMethod,
      };

      setState((prev) => ({
        ...prev,
        orders: [record, ...prev.orders],
        bag: [],
        promoCode: null,
      }));
      return record;
    },
    [state.bag, subtotal, discountAmount]
  );

  const submitReturn = useCallback((orderId: string, reason: string) => {
    const req: ReturnRequest = {
      id: `#RET-${Math.floor(1000 + Math.random() * 8999)}`,
      orderId,
      reason,
      createdAt: 'Dec 20, 2026',
    };
    setState((prev) => ({ ...prev, returns: [req, ...prev.returns] }));
    return req;
  }, []);

  return (
    <StoreContext.Provider
      value={{
        route,
        activeProductId,
        activeAccountTab,
        navigate,
        bag: state.bag,
        bagCount,
        subtotal,
        discountRate,
        discountAmount,
        promoCode: state.promoCode,
        shippingCost,
        taxAmount,
        estimatedTotal,
        selectedSamples: state.selectedSamples,
        giftWrap: state.giftWrap,
        addToBag,
        updateBagQty,
        removeFromBag,
        saveBagItemForLater,
        toggleSample,
        setGiftWrap,
        applyPromoCode,
        clearPromoCode,
        wishlistIds: state.wishlistIds,
        toggleWishlist,
        isWishlisted,
        addresses: state.addresses,
        addAddress,
        orders: state.orders,
        placeOrder,
        returns: state.returns,
        submitReturn,
        searchOpen,
        setSearchOpen,
        toastMessage,
        showToast,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
