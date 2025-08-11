import React, { useState , useEffect, useRef } from "react";
import "./subs.css";

const Subs = () => {
  const [subscriptions, setSubscriptions] = useState([]);
  const [newSub, setNewSub] = useState({
    name: "",
    price: "",
    renewalDate: "",
    alertBefore: 1,
    email: ""
  });
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        overlayRef.current &&
        !overlayRef.current.contains(event.target) &&
        aboutBtnRef.current &&
        !aboutBtnRef.current.contains(event.target)
      ) {
        setShowOverlay(false);
      }
    };
  
    document.addEventListener("mousedown", handleClickOutside);
  
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);  
  const overlayRef = useRef(null);
const aboutBtnRef = useRef(null);

  const [showOverlay, setShowOverlay] = useState(false);
  const [showForm, setShowForm] = useState(false);

  const handleChange = (e) => {
    setNewSub({ ...newSub, [e.target.name]: e.target.value });
  };

  const addSubscription = async () => {
    
    if (newSub.name && newSub.price && newSub.renewalDate && newSub.email) {
      const formattedSub = {
        ...newSub,
        price: `₹${newSub.price}`,
        alertBefore: parseInt(newSub.alertBefore)
      };
      setSubscriptions([...subscriptions, formattedSub]);
      setNewSub({ name: "", price: "", renewalDate: "", alertBefore: 1, email: "" });
      setShowForm(false);

      try {
        await fetch("http://localhost:5000/subscriptions", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formattedSub)
        });

      } catch (error) {
        console.error("Error adding subscription:", error);
      }
    }
    else{
      alert("Please fill all the fields correctly.");
    }
  };
  const handleDelete = (indexToDelete) => {
    const updatedSubs = subscriptions.filter((_, index) => index !== indexToDelete);
    setSubscriptions(updatedSubs);
  };
  
  return (
    <div className="container">
      <div className="div">
        <video autoPlay muted loop id="black-video">
          <source  src="black.mp4" type="video/mp4" />
        </video>
        <div className="div1">
        </div>
      </div>
      <nav className="navbar">
        <ul className="nav-list">
          <li><button className="home" onClick={()=>setShowForm(false)}>Home</button></li>
          <li> <button className="home"   ref={aboutBtnRef} onClick={() => {setShowOverlay(true)}}>About</button></li>
          <li> <button className="home">Service</button></li>
          <li><button className="home">Contact</button></li>
        </ul>
      </nav>
      <h1 className={`text1 ${showForm ? "signature" : ""}`}>
  {["S", "u", "b", "s", "c", "r", "i", "p", "t", "i", "o", "n"].map((letter, index) => (
    <span key={`title-${showForm}-${index}`} style={{ "--i": index + 2 }}>
      {letter}
    </span>
  ))}
  <span>&nbsp;</span> {}
  {["T", "r", "a", "c", "k", "e", "r"].map((letter, index) => (
    <span key={`title-${showForm}-${index}`} style={{ "--i": index + 5 }}>
      {letter}
    </span>
  ))}
</h1>
<p className="para2" style={{ display: showForm ? "none" : "block" }}>Add the details below,  you will be mailed when u need ;  Give it a try  ; )</p>
<div className="overlay"   ref={overlayRef}style={{ display: showOverlay ? "block" : "none" }}onMouseLeave={() => setShowOverlay(false)}>
{showOverlay && (
  <p className="para">This website is purposefully used to remind the subscription you made in all platforms. All you have to do is just fill the details in the form and you will be reminded when you need.
  </p>
  
)}
</div>
      <button
        className="add-btn"
        onClick={() => setShowForm(!showForm)} style={({ display: showForm ? "none" : "block" })}
      >
        Add Subscription 📂
      </button>

      {showForm && (
        <div className="input">
                <h1>Add your details</h1>
          <table>
            <tbody>
              <tr className="in-text">
                <td>Service name </td>
                <td>
                  <input
                  type="text"
                  name="name"
                  value={newSub.name}
                  onChange={handleChange}
                  
                  placeholder="Service Name"/>
                  </td>
                  </tr>
                  <tr className="in-price">
                    <td>Plan price</td>
                    <td>                    
                      <input
                      type="number"
                      name="price"
                      value={newSub.price}
                      onChange={handleChange}
                      placeholder="Price (₹)"
                      required/>
                    </td>
                  </tr>
                  <tr className="in-date">
                    <td>Plan Expiring Date</td>
                    <td> 
                      <input
                      type="date"
                      name="renewalDate"
                      value={newSub.renewalDate}
                      onChange={handleChange}
                      required/>
                    </td>
                  </tr>
                  <tr className="in-alert">
                    <td>Days to end</td>
                    <td>          
                      <input
                      type="number"
                      name="alertBefore"
                      value={newSub.alertBefore}
                      onChange={handleChange}
                      min="1"
                      max="30"
                      required/>
                    </td>
                  </tr>
                  <tr className="in-mail">
                    <td>Mail</td>
                    <td>        
                      <input
                      type="email"
                      name="email"
                      value={newSub.email}
                      onChange={handleChange}
                      placeholder="Your Email"
                      required/>
                    </td>
                  </tr>
            </tbody>
          </table>
          <div className="button-div">
            <button className="add-btn" onClick={addSubscription} >
            Add Subscription ✅
          </button>
          <button className="cancel" onClick={() => setShowForm(!showForm)} style={({ display: showForm ? "block" : "none" })}>Cancel</button>
          </div>
        </div>
      )}

      {subscriptions.length > 0 ? (
        <div className="table-responsive">
          <table className="sub-table">
            <thead className="table-dark">
              <tr>
                <th>Service</th>
                <th>Price</th>
                <th>Renewal Date</th>
                <th>Alert Before (Days)</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {subscriptions.map((sub, index) => (
                <tr key={index}>
                  <td className="fw-bold">{sub.name}</td>
                  <td className="text-success fw-bold">{sub.price}</td>
                  <td className="text-danger">{new Date(sub.renewalDate).toLocaleDateString("en-IN")}</td>
                  <td className="text-info fw-bold">{sub.alertBefore} day(s)</td>
                  <td><button onClick={()=>handleDelete(index)}>🗑️</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="yet">{/*No subscriptions added yet. Use the form above.*/}</p>
      )}
    </div>
  );
};

export default Subs;
