import Principal "mo:base/Principal";
import OrderedMap "mo:base/OrderedMap";
import Nat "mo:base/Nat";
import Text "mo:base/Text";
import Time "mo:base/Time";
import Iter "mo:base/Iter";
import Debug "mo:base/Debug";
import Array "mo:base/Array";

actor KapsulAbadi {

  public type Capsule = {
    id : Nat;
    title : Text;
    content : Text;
    createdAt : Int;
    owner : Principal;
  };

  transient let natMap = OrderedMap.Make<Nat>(Nat.compare);
  transient let principalMap = OrderedMap.Make<Principal>(Principal.compare);

  var nextId = 0;
  var capsules : OrderedMap.Map<Nat, Capsule> = natMap.empty<Capsule>();
  var userCapsules : OrderedMap.Map<Principal, [Nat]> = principalMap.empty<[Nat]>();

  let maxTitleLength : Nat = 100;
  let maxContentLength : Nat = 1000;

  func validateInput(title : Text, content : Text) {
    if (Text.size(title) == 0 or Text.size(title) > maxTitleLength) {
      Debug.trap("Judul harus antara 1 dan 100 karakter");
    };
    if (Text.size(content) == 0 or Text.size(content) > maxContentLength) {
      Debug.trap("Pesan harus antara 1 dan 1000 karakter");
    };
  };

  public shared ({ caller }) func createCapsule(title : Text, content : Text) : async Nat {
    validateInput(title, content);

    let id = nextId;
    nextId += 1;

    let capsule : Capsule = {
      id;
      title;
      content;
      createdAt = Time.now();
      owner = caller;
    };

    capsules := natMap.put(capsules, id, capsule);

    let existingCapsules = switch (principalMap.get(userCapsules, caller)) {
      case (?ids) ids;
      case null [];
    };
    userCapsules := principalMap.put(userCapsules, caller, Array.append(existingCapsules, [id]));

    id;
  };

  public shared ({ caller }) func getMyCapsules() : async [Capsule] {
    let myCapsuleIds = switch (principalMap.get(userCapsules, caller)) {
      case (?ids) ids;
      case null return [];
    };

    let myCapsules = Array.mapFilter<Nat, Capsule>(
      myCapsuleIds,
      func(id) {
        switch (natMap.get(capsules, id)) {
          case (?capsule) ?capsule;
          case null null;
        };
      },
    );

    myCapsules;
  };

  public shared ({ caller }) func getCapsule(id : Nat) : async Capsule {
    switch (natMap.get(capsules, id)) {
      case (?capsule) {
        if (capsule.owner != caller) {
          Debug.trap("Akses ditolak");
        };
        capsule;
      };
      case null Debug.trap("Kapsul tidak ditemukan");
    };
  };

  public query func getCapsuleCount() : async Nat {
    natMap.size(capsules);
  };

  public query func getAllCapsules() : async [Capsule] {
    Iter.toArray(natMap.vals(capsules));
  };
};
