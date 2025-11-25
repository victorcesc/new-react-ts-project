// import { Navigate } from "react-router-dom";
// import { LanguageManager } from "../constants/lang";
// import { USER_STORE_PERMISSIONS } from "../models";
// import { ChangelogPage } from "../pages/changelog/Changelog";
// import { DeliveryPage } from "../pages/delivery/DeliveryPage";
// import { HomePage2 } from "../pages/home";
// import { LoginPage, RecoveryPasswordPage } from "../pages/login";
// import { OrderDetails } from "../pages/order/OrderList/OrderDetails/OrderDetails";
// import { OrderList } from "../pages/order/OrderList/OrderList";
// import { ManipulationQueue } from "../pages/order/queues/ManipulationQueue";
// import { PrintQueuePage } from "../pages/order/queues/PrintQueue/PrintQueuePage";
// import { SwappingQueue } from "../pages/order/queues/SwappingQueue";
// import { TodayQueue } from "../pages/order/queues/TodayQueue";
// import { PickupPage } from "../pages/pickup/PickupPage";
// import QueueMenu from "../pages/QueueMenu";

import { LoginPage } from '../pages/login/LoginPage';

// const translations = LanguageManager.getTranslations();
export const PAGES = {
  /**
   *==============
   * PUBLIC PAGES
   *==============
   */
  LOGIN: {
    title: 'Login',
    path: '/login',
    description: null,
    element: <LoginPage />,
    isPrivate: false,
  },
  //   RECOVERY_PASSWORD: {
  //     title: "Recuperação de senha",
  //     path: "/login/recovery-password",
  //     description: null,
  //     element: <RecoveryPasswordPage />,
  //     isPrivate: false,
  //   },
  //   CHANGELOG: {
  //     title: "Changelog",
  //     path: "/changelog",
  //     description: null,
  //     element: <ChangelogPage />,
  //     isPrivate: false,
  //   },
};
