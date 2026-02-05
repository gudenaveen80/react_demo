import { MessagesComponent } from "./Components/Msg"
import { MediaFiles } from "./Components/Media"
export const age=22
 function App(){
  return <>
    <h4>this is export and import one...</h4>
  </>
}
export default App

export function Naveen(){
  return <>
    <h4>this is named export used widely...</h4>
    <MessagesComponent/>
    <MediaFiles/>

  </>
}