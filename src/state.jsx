import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { media } from "./content.js";

const KEY = "xae-united-demo-v1";

export const demoFamilies = [
  {
    id: "maria",
    name: "Maria Raimundo",
    email: "maria.raimundo@xaeunited.demo",
    player: {
      code: "XAE-2027-0001",
      fullName: "Santiago Raimundo",
      dob: "2016-03-15",
      age: 10,
      gender: "male",
      birthPlace: "Stamford",
      nationality: "United States",
      campus: "stamford",
      position: "fwd",
      guardianName: "Maria Raimundo",
      guardianRelation: "mother",
      guardianPhone: "+1 (203) 555-0148",
      guardianEmail: "maria.raimundo@xaeunited.demo",
      photo: media("santiago.jpg"),
      street: "Stamford",
      city: "Stamford",
      state: "CT",
      zip: "06902",
    },
  },
  {
    id: "andrea",
    name: "Andrea Salas",
    email: "andrea.salas@xaeunited.demo",
    player: null,
  },
];

const AcademyContext = createContext(null);

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function AcademyProvider({ children }) {
  const saved = load();
  const [lang, setLang] = useState(saved?.lang || "en");
  const [user, setUser] = useState(saved?.user || null);
  const [cart, setCart] = useState(saved?.cart || []);
  const [orders, setOrders] = useState(() => {
    if (saved?.orders) return saved.orders;
    if (saved?.order && saved?.user?.id) return { [saved.user.id]: saved.order };
    return {};
  });
  const [seq, setSeq] = useState(saved?.seq || 2);
  const order = user ? orders[user.id] || null : null;

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify({ lang, user, cart, orders, seq }));
  }, [lang, user, cart, orders, seq]);

  const api = useMemo(() => {
    function signIn(email, password) {
      if (password.trim() !== "xae2027") return false;
      const found = demoFamilies.find((family) => family.email === email.trim().toLowerCase());
      if (!found) return false;
      setUser(structuredClone(found));
      return true;
    }

    function signOut() {
      setUser(null);
    }

    function resetDemo() {
      setUser(null);
      setCart([]);
      setOrders({});
      setSeq(2);
      setLang("en");
    }

    function addItem(item) {
      setCart((current) => {
        const existing = current.find((line) => line.id === item.id);
        if (existing) {
          return current.map((line) => (line.id === item.id ? { ...line, qty: line.qty + 1 } : line));
        }
        return [...current, { ...item, qty: 1 }];
      });
    }

    function setQty(id, qty) {
      setCart((current) => current.flatMap((line) => (line.id === id ? (qty < 1 ? [] : [{ ...line, qty }]) : [line])));
    }

    function removeItem(id) {
      setCart((current) => current.filter((line) => line.id !== id));
    }

    function placeOrder() {
      if (!user || cart.length === 0) return null;
      const total = cart.reduce((sum, line) => sum + line.price * line.qty, 0);
      const next = {
        id: `XA-${Date.now().toString().slice(-6)}`,
        items: cart,
        total,
        at: new Date().toISOString(),
      };
      setOrders((current) => ({ ...current, [user.id]: next }));
      setCart([]);
      return next;
    }

    function savePlayer(player) {
      let code = player.code;
      if (!code) {
        code = `XAE-2027-${String(seq).padStart(4, "0")}`;
        setSeq((value) => value + 1);
      }
      const next = { ...player, code };
      setUser((current) =>
        current
          ? { ...current, name: current.name || player.guardianName, player: next }
          : {
              id: `family-${Date.now()}`,
              name: player.guardianName,
              email: player.guardianEmail,
              player: next,
            },
      );
      return next;
    }

    return {
      lang,
      setLang,
      user,
      cart,
      order,
      signIn,
      signOut,
      resetDemo,
      addItem,
      setQty,
      removeItem,
      placeOrder,
      savePlayer,
    };
  }, [lang, user, cart, orders, order, seq]);

  return <AcademyContext.Provider value={api}>{children}</AcademyContext.Provider>;
}

export function useAcademy() {
  const ctx = useContext(AcademyContext);
  if (!ctx) throw new Error("useAcademy outside provider");
  return ctx;
}
