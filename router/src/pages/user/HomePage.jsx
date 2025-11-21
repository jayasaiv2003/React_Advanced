import React from 'react';
  
 
const HomePage = () => {
      const value =useSelector((state)=>state.counter.value);
      const dispatch=useDispatch();
      const incrementHandler=() =>{
        dispatch(increment())
      }
        return <div></div>;
}

export default HomePage;