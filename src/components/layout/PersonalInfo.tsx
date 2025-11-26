import { useEffect, useState } from "react";
import { useSelectedState } from "../../store";
interface InformationTypes {
  name: string;
  type?: string;
}

export default function PersonalInfo() {
  const { selectedList } = useSelectedState();
  const [info, setInfo] = useState<InformationTypes[]>([]);
  console.log("info: ", info);

  useEffect(() => {
    if (selectedList.name === "Account Details") {
      setInfo([
        { name: "First Name" },
        { name: "Last Name" },
        { name: "Email Address" },
        { name: "Phone no" },
        { name: "UserName" },
      ]);
    } else if (selectedList.name === "Address") {
    } else {
      setInfo([]);
    }
  }, [selectedList]);
  return (
    <div className="personalinfo-wrapper">
      <div className="personalinfo-container"></div>
      <h4>Personal Information</h4>
      <div className="personal-details-container">
        {/* <div className="details">
          <label>First Name</label>
          <input required type="string" />
        </div>
        <div className="details">
          <label>Last Name</label>
          <input required type="string" />
        </div>
        <div className="details">
          <label>Email address</label>
          <input required type="email" />
        </div>
        <div className="details">
          <label>Phone no</label>
          <input type="number" />
          <input required type="string" />
        </div>
        <div className="details">
          <label>UserName</label>
          <input required type="string" />
        </div> */}
        {info &&
          info.map((val, i) => (
            <div className="details" key={i}>
              <label htmlFor="">{val.name}*</label>
              <input type="string" />
            </div>
          ))}
      </div>
      <h4>Password Change</h4>
      <div className="password-container">
        <div className="password">
          <label>Current Password</label>
          <input required type="password" />
        </div>
        <div className="password">
          <label>New Password</label>
          <input required type="password" />
        </div>
        <div className="password">
          <label>Confirm New Password</label>
          <input required type="password" />
        </div>
      </div>

      <button>Save Changes</button>
    </div>
  );
}
