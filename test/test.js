const { expect, assert } = require('chai');
const Mtrx = require('mtrx');

describe('Тестування бібліотеки Mtrx', () => {
  let a, b;

  before(() => {
  });

  beforeEach(() => {
    a = new Mtrx([
      [1, 2],
      [3, 4]
    ]);
    b = new Mtrx([
      [5, 6],
      [7, 8]
    ]);
  });

  describe('Створення матриць', () => {
    it('має створювати матрицю із двовимірного масиву', () => {
      expect(a).to.be.an.instanceOf(Mtrx);
      expect(a[0]).to.deep.equal([1, 2]);
      expect(a[1]).to.deep.equal([3, 4]);
    });

    it('має створювати нульову матрицю через Mtrx.zeros', () => {
      const zeros = Mtrx.zeros(2, 2);
      expect(zeros).to.deep.equal(new Mtrx([[0, 0], [0, 0]]));
    });

    it('має створювати одиничну матрицю через Mtrx.eye', () => {
      const eye = Mtrx.eye(2);
      assert.strictEqual(eye[0][0], 1);
      assert.strictEqual(eye[0][1], 0);
      assert.strictEqual(eye[1][0], 0);
      assert.strictEqual(eye[1][1], 1);
    });
  });

  describe('Властивості матриць', () => {
    it('має правильно повертати кількість рядків та стовпців', () => {
      expect(a.rows).to.equal(2);
      expect(a.cols).to.equal(2);
    });

    it('має коректно обчислювати визначник', () => {
      // 1*4 - 2*3 = 4 - 6 = -2
      expect(a.det).to.equal(-2);
    });
  });

  describe('Арифметичні операції', () => {
    it('має додавати дві матриці', () => {
      const res = a.add(b);
      expect(res).to.deep.equal(new Mtrx([[6, 8], [10, 12]]));
    });

    it('має множити матрицю на скаляр', () => {
      const res = Mtrx.mul(a, 2);
      expect(res).to.deep.equal(new Mtrx([[2, 4], [6, 8]]));
    });

    it('має виконувати множення матриць', () => {
      // [1*5 + 2*7, 1*6 + 2*8] = [19, 22]
      // [3*5 + 4*7, 3*6 + 4*8] = [43, 50]
      const res = Mtrx.mul(a, b);
      expect(res).to.deep.equal(new Mtrx([[19, 22], [43, 50]]));
    });

    it('має викидати TypeError при додаванні матриць різного розміру', () => {
      const incompatible = new Mtrx(3, 3);
      expect(() => a.add(incompatible)).to.throw(TypeError);
    });
  });

  describe('Перетворення матриць', () => {
    it('має правильно транспонувати матрицю', () => {
      const transposed = a.T();
      expect(transposed).to.deep.equal(new Mtrx([[1, 3], [2, 4]]));
    });

    it('має обчислювати обернену матрицю', () => {
      const inv = a.inv();
      const identity = a.rightMul(inv);
      // A * A^-1 має давати одиничну матрицю
      expect(identity[0][0]).to.be.closeTo(1, 1e-10);
      expect(identity[0][1]).to.be.closeTo(0, 1e-10);
      expect(identity[1][0]).to.be.closeTo(0, 1e-10);
      expect(identity[1][1]).to.be.closeTo(1, 1e-10);
    });
  });
});

