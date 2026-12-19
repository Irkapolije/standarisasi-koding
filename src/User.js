/**
 * Merepresentasikan pengguna dengan validasi dasar atribut.
 */
class User {
  /**
   * @param {string} name Nama pengguna.
   * @param {string} email Alamat email pengguna.
   * @param {number} age Usia pengguna (0-150).
   * @throws {Error} Jika input tidak valid.
   */
  constructor(name, email, age) {
    const normalizedName = typeof name === 'string' ? name.trim() : '';
    const normalizedEmail = typeof email === 'string' ? email.trim() : '';

    if (!normalizedName) {
      throw new Error('Name required');
    }
    if (
      !normalizedEmail ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)
    ) {
      throw new Error('Invalid email');
    }
    if (
      typeof age !== 'number' ||
      !Number.isFinite(age) ||
      age < 0 ||
      age > 150
    ) {
      throw new Error('Invalid age');
    }

    this.name = normalizedName;
    this.email = normalizedEmail;
    this.age = age;
  }

  /** @returns {string} */
  getName() {
    return this.name;
  }

  /** @returns {string} */
  getEmail() {
    return this.email;
  }

  /** @returns {number} */
  getAge() {
    return this.age;
  }
}

module.exports = User;
