function getOrder(kind: string | number): string {
  if (typeof kind === "string") {
    return `Making ${kind} drink`;
  }
  return `drink order: ${kind}`;
}

function serveDrink(msg?: string) {
  if (msg) {
    return `Serving ${msg}`;
  }
  return `Serving default drink`;
}

function orderDrink(size: "small" | "medium" | "large" | number) {
  if (size === "small") {
    return `small drink`;
  }

  if (size === "medium" || size === "large") {
    return `make extra drink`;
  }

  return `drink order #${size}`;
}

class Drink {
  serve() {
    return `Serving Drinks`;
  }
}

class Food {
  serve() {
    return `Serving Foods`;
  }
}

function serve(order: Drink | Food) {
  if (order instanceof Drink) {
    return order.serve();
  }
}

type DrinkOrder = {
  type: string;
  sugar: number;
};

function isDrinkOrder(obj: any): obj is DrinkOrder {
  return (
    typeof obj === "object" &&
    obj !== null &&
    typeof obj.type === "string" &&
    typeof obj.type === "number"
  );
}

function serveOrder(item: DrinkOrder | string) {
  if (isDrinkOrder(item)) {
    return `Serving ${item.type} drink with ${item.sugar} sugar`;
  }
  return `serving custom drink: ${item}`;
}

type MasalaChai = { type: "masala"; spicelevel: number };
type GingerChai = { type: "ginger"; amount: number };
type ElaichiChai = { type: "elaichi"; aroma: number };

type Chai = MasalaChai | GingerChai | ElaichiChai;

function MakeChai(order: Chai) {
  switch (order.type) {
    case "masala":
      return "Masala Chai";

      break;

    case "ginger":
      return "Ginger Chai";

      break;

    case "elaichi":
      return "Elaichi Chai";

      break;
  }
}

function brew(order: MasalaChai | GingerChai){
    if("spicelevel" in order){
        // 
    }
}

function isStringArray(arr: unknown): arr is string[]{
    return
}
