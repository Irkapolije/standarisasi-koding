function normalizeQuantity(quantity) {
  if (quantity === undefined) {
    return 1;
  }
  if (
    typeof quantity !== 'number' ||
    !Number.isFinite(quantity) ||
    quantity <= 0
  ) {
    throw new Error('Invalid quantity');
  }
  return quantity;
}

function validateRate(rate, label) {
  if (
    typeof rate !== 'number' ||
    !Number.isFinite(rate) ||
    rate < 0 ||
    rate > 1
  ) {
    throw new Error(`Invalid ${label} rate`);
  }
}

/**
 * Keranjang belanja sederhana dengan perhitungan subtotal, diskon, dan pajak.
 */
class ShoppingCart {
  constructor() {
    this.items = [];
  }

  /**
   * Menambahkan item ke keranjang atau menggabungkan kuantitas jika sudah ada.
   * @param {{name: string, price: number, quantity?: number}} item
   * @throws {Error} Jika item, harga, atau kuantitas tidak valid.
   */
  addItem(item) {
    if (!item || typeof item.name !== 'string' || item.name.trim() === '') {
      throw new Error('Invalid item');
    }
    if (typeof item.price !== 'number' || !Number.isFinite(item.price)) {
      throw new Error('Invalid item');
    }
    if (item.price < 0) {
      throw new Error('Price cannot be negative');
    }

    const quantity = normalizeQuantity(item.quantity);
    const name = item.name.trim();
    const existing = this.items.find((entry) => entry.name === name);

    if (existing) {
      existing.quantity += quantity;
      return;
    }

    this.items.push({ name, price: item.price, quantity });
  }

  /**
   * Menghapus item berdasarkan nama.
   * @param {string} name
   * @throws {Error} Jika item tidak ditemukan.
   */
  removeItem(name) {
    const index = this.items.findIndex((entry) => entry.name === name);
    if (index === -1) {
      throw new Error('Item not found');
    }
    this.items.splice(index, 1);
  }

  /** @returns {number} */
  calculateSubtotal() {
    return this.items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
  }

  /**
   * Menghitung total akhir setelah diskon dan pajak (dibulatkan ke integer terdekat).
   * @param {number} [discountRate=0] Rentang 0 sampai 1.
   * @param {number} [taxRate=0] Rentang 0 sampai 1.
   * @returns {number}
   */
  calculateTotal(discountRate = 0, taxRate = 0) {
    validateRate(discountRate, 'discount');
    validateRate(taxRate, 'tax');

    const subtotal = this.calculateSubtotal();
    const discountedSubtotal = subtotal * (1 - discountRate);
    return Math.round(discountedSubtotal * (1 + taxRate));
  }

  /** @returns {number} */
  getItemCount() {
    return this.items.reduce((sum, item) => sum + item.quantity, 0);
  }

  clear() {
    this.items = [];
  }
}

module.exports = ShoppingCart;
