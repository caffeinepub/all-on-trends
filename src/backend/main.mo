import Text "mo:core/Text";
import Iter "mo:core/Iter";
import List "mo:core/List";
import Time "mo:core/Time";
import Int "mo:core/Int";
import Order "mo:core/Order";
import Runtime "mo:core/Runtime";

actor {
  type Message = {
    id : Nat;
    name : Text;
    email : Text;
    phone : Text;
    message : Text;
    timestamp : Time.Time;
  };

  module Message {
    public func compare(message1 : Message, message2 : Message) : Order.Order {
      Int.compare(message2.timestamp, message1.timestamp);
    };
  };

  var nextId = 0;
  let allMessages = List.empty<Message>();

  public shared ({ caller }) func submitMessage(name : Text, email : Text, phone : Text, message : Text) : async () {
    let newMessage : Message = {
      id = nextId;
      name;
      email;
      phone;
      message;
      timestamp = Time.now();
    };

    allMessages.add(newMessage);
    nextId += 1;
  };

  public query ({ caller }) func getAllMessages() : async [Message] {
    allMessages.values().toArray().sort();
  };

  public query ({ caller }) func countMessages() : async Nat {
    allMessages.size();
  };

  public query ({ caller }) func getMessage(id : Nat) : async Message {
    let message = allMessages.values().find(func(m) { m.id == id });
    switch (message) {
      case (?message) { message };
      case (null) { Runtime.trap("Message not found") };
    };
  };
};
