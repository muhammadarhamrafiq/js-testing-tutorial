const {capitalize, reverseString, calculator, caesarCipher, analyzeArray} = require('./methods');

test('capitalize' , ()=>{
    expect(capitalize("hello")).toBe("Hello");
    expect(capitalize("world")).toBe("World");
})

test("reverseString" , ()=>{
    expect(reverseString("hello")).toBe("olleh");
    expect(reverseString("world")).toBe("dlrow");
})

test("calculator" , ()=>{
    expect(calculator.add(1, 2)).toBe(3);
    expect(calculator.subtract(5, 3)).toBe(2);
    expect(calculator.multiply(2, 3)).toBe(6);
    expect(calculator.divide(6, 2)).toBe(3);
    expect(calculator.divide(5, 0)).toBe(Infinity);
})

test("caesarCipher" , ()=>{
    expect(caesarCipher("xyz" , 3)).toBe("abc");
    expect(caesarCipher("HeLLo" , 3)).toBe("KhOOr");
    expect(caesarCipher("Hello, World!" , 3)).toBe("Khoor, Zruog!");
})

test("analyzeArray" , ()=>{
    expect(analyzeArray([1, 2, 3, 4, 5])).toEqual({
        average: 3,
        min: 1,
        max: 5,
        length: 5
    });
    expect(analyzeArray([10, 20, 30])).toEqual({
        average: 20,
        min: 10,
        max: 30,
        length: 3
    });
})