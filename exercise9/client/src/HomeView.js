import Main from "./Main.js";
import { MAIN_DATA } from "./data.js";
import Body from "./Body.js";

function HomeView() {
  return (
      <Main content={
        <>
        <p>{MAIN_DATA[0].content}   </p>

        <Body/>
        </> 
      } />  
      

  );
}

export default HomeView;
