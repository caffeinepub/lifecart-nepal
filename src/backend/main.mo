import Array "mo:core/Array";
import Text "mo:core/Text";
import Map "mo:core/Map";
import Order "mo:core/Order";
import Iter "mo:core/Iter";
import Runtime "mo:core/Runtime";
import List "mo:core/List";
import Time "mo:core/Time";
import Nat "mo:core/Nat";
import Int "mo:core/Int";
import Float "mo:core/Float";

actor {
  type Product = {
    id : Text;
    category : Text;
    name : Text;
    description : Text;
    price : Float;
    comparePrice : ?Float;
    images : [Text];
    rating : ?Float;
    inventory : Nat;
    timestamp : Time.Time;
  };

  type CartItem = {
    productId : Text;
    quantity : Nat;
  };

  type Cart = {
    id : Text;
    items : [CartItem];
  };

  type CheckoutData = {
    name : Text;
    email : Text;
    phone : Text;
    address : Text;
    country : Text;
    paymentMethod : PaymentMethod;
  };

  type PaymentMethod = {
    #eSewa;
    #PayPal;
  };

  type CheckoutResult = {
    orderId : Text;
    total : Float;
    paymentInstructions : Text;
  };

  type CheckoutRequest = {
    cart : Cart;
    checkoutData : CheckoutData;
  };

  type OrderStatus = {
    #pendingPayment;
    #confirmed;
    #shipped;
    #delivered;
    #cancelled;
  };

  type Order = {
    id : Text;
    cart : Cart;
    status : OrderStatus;
    total : Float;
    checkoutData : CheckoutData;
    paymentReference : ?Text;
    timestamp : Time.Time;
  };

  module Product {
    public func compare(p1 : Product, p2 : Product) : Order.Order {
      Text.compare(p1.name, p2.name);
    };
  };

  let products = Map.empty<Text, Product>();

  let orders = Map.empty<Text, Order>();

  public query ({ caller }) func getProduct(productId : Text) : async Product {
    switch (products.get(productId)) {
      case (null) { Runtime.trap("Product " # productId # " not found.") };
      case (?product) { product };
    };
  };

  public query ({ caller }) func searchProducts(searchText : Text, maxResults : ?Nat) : async [Product] {
    let filtered = products.values().filter(
      func(product) {
        product.name.contains(#text searchText);
      }
    )
    .toArray();
    filtered.sliceToArray(
      0, switch (maxResults) {
        case (?maxResults) { Nat.min(filtered.size(), maxResults) };
        case (null) { filtered.size() };
      }
    );
  };

  public query ({ caller }) func getAllProducts() : async [Product] {
    products.values().toArray();
  };

  public query ({ caller }) func getProductsByCategory(category : Text) : async [Product] {
    let filtered = products.values().filter(
      func(product) {
        Text.equal(product.category, category);
      }
    )
    .toArray();
    filtered;
  };

  public query ({ caller }) func getProductPage(sortBy : ?Text, page : ?Nat, pageSize : ?Nat) : async [Product] {
    let sortedProducts = products.values().toArray().sort();
    let actualPageSize : Int = switch (pageSize) {
      case (?n) { n.toInt() };
      case (null) { 10 };
    };
    let actualPage : Int = switch (page) {
      case (?n) { n.toInt() };
      case (null) { 1 };
    };
    let start : Int = if (actualPage <= 1) { 0 } else { (actualPage - 1) * actualPageSize };
    let end : Int = start + actualPageSize;
    sortedProducts.sliceToArray(
      start.toNat(),
      Nat.min(sortedProducts.size(), end.toNat()),
    );
  };

  public shared ({ caller }) func startCheckout(request : CheckoutRequest) : async CheckoutResult {
    let orderId = request.cart.id;
    let total = computeCartTotal(request.cart);

    if (total <= 1.0) { Runtime.trap("Total is too low. Rejecting transaction.") };

    let paymentInstructions = switch (request.checkoutData.paymentMethod) {
      case (#eSewa) {
        let payment_message =
          "Pay with eSewa to +977 9707119897. Thank you for supporting a Nepalese startup.";
        payment_message # "\n";
      };
      case (#PayPal) {
        let payment_message =
          "Send payment through PayPal to rewal1242@gmail.com. Thank you!";
        payment_message # "\n";
      };
    };

    let order : Order = {
      id = orderId;
      cart = request.cart;
      status = #pendingPayment;
      total;
      checkoutData = request.checkoutData;
      paymentReference = null;
      timestamp = Time.now();
    };

    orders.add(orderId, order);

    {
      orderId;
      total;
      paymentInstructions;
    };
  };

  func computeCartTotal(cart : Cart) : Float {
    var total = 0.00;
    for (cartItem in cart.items.values()) {
      switch (products.get(cartItem.productId)) {
        case (?product) {
          total += product.price * cartItem.quantity.toFloat();
        };
        case (null) { Runtime.trap("Product " # cartItem.productId # " not found."); };
      };
    };
    total;
  };

  public shared ({ caller }) func confirmPayment(orderId : Text, paymentReference : Text) : async () {
    switch (orders.get(orderId)) {
      case (null) { Runtime.trap("Order " # orderId # " not found.") };
      case (?order) {
        if (order.status != #pendingPayment) {
          Runtime.trap("Order is not in 'Pending Payment' status.");
        };

        let updatedOrder = {
          order with
          status = #confirmed;
          paymentReference = ?paymentReference;
        };

        orders.add(orderId, updatedOrder);
      };
    };
  };
};
