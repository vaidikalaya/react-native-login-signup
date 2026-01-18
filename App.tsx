import { StatusBar } from "react-native";
import "./global.css"
import AppNavigation from "./navigation/AppNavigation" ;

export default function App() {
  return (<>
    <StatusBar hidden/>
    <AppNavigation />
  </>);
}