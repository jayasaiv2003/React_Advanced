import RouterSetup from "./router/RouterSetup";
import {Provider} from 'react-redux';
import {store} from './redux/store';
import { PersistGate } from "redux-persist/integration/react";
import { persistedStore } from "./redux/slices/store";

function App() {
  

  return (
    <>
       <Provider store={store}>
        <PersistGate persistor={persistedStore}>
          <RouterSetup/>
        </PersistGate>
       </Provider>
    </>
  )
}

export default App
