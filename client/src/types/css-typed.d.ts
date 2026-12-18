// types/css-typed-om.d.ts
interface CSSTranslate extends CSSTransformComponent {
  x: CSSNumericValue;
  y: CSSNumericValue;
  z?: CSSNumericValue;
}

declare class CSSTranslate {
  constructor(x: CSSNumericValue, y: CSSNumericValue, z?: CSSNumericValue);
}

declare namespace CSS {
  const Translate: typeof CSSTranslate;
}