class MyClass {
  private static myAttr: string = 'hello'

  constructor() {}

  getMyAttr = () => MyClass.myAttr
}

const instance = new MyClass()

console.log(instance.getMyAttr())