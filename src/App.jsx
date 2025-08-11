import React from "react";
import Subs from "./subs";

const App = () => {
  const handleAddSubscription = (subscription) => {
    console.log("New Subscription:", subscription);
  };

  return (
    <div className="container mt-4">
      
      <Subs onAddSubscription={handleAddSubscription} />
    </div>
  );
};

export default App;
