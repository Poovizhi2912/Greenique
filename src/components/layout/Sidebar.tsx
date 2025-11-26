import { useState, type JSX } from "react";
import {
  AccountDetailsIcon,
  AddressIcon,
  CartIcon,
  DownloadsIcon,
  LogOutIcon,
  ReportsIcon,
  SupportIcon,
  WishlistIcon,
  type IconProps,
} from "../../assets/icons/Icons";
import { useSelectedState } from "../../store";

export interface listType {
  id: number;
  name: string;
  icon?: ({ active }: IconProps) => JSX.Element;
}
export default function Sidebar() {
  const lists = [
    {
      name: "Account Details",
      id: 1,
      icon: AccountDetailsIcon,
    },
    {
      name: "Address",
      id: 2,
      icon: AddressIcon,
    },
    {
      name: "Orders",
      id: 3,
      icon: CartIcon,
    },
    {
      name: "Wishlist",
      id: 4,
      icon: WishlistIcon,
    },
    {
      name: "Reports",
      id: 5,
      icon: ReportsIcon,
    },
    {
      name: "Downloads",
      id: 6,
      icon: DownloadsIcon,
    },
    {
      name: "Support",
      id: 7,
      icon: SupportIcon,
    },
    {
      name: "Logout",
      id: 8,
      icon: LogOutIcon,
    },
  ];
  const { selectedList, setSelectedList } = useSelectedState();
  console.log(
    "lists: ",
    lists.map((val) => val.icon)
  );
  return (
    <div className="myaccount-wrapper">
      <div className="myaccount-container">
        <h4 className="heading">My Account</h4>
        {lists.map((val) => (
          <div
            key={val.id}
            className={
              selectedList.id === val.id
                ? "list-details-container-active"
                : "list-details-container"
            }
            onClick={() => setSelectedList(val)}
          >
            <div className="icon-container">
              <val.icon
                active={selectedList.name === val.name ? true : false}
              />
            </div>
            <p className="list-name ">{val.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
