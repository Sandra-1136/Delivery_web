import React, { useState } from 'react'
import './Home.css'
import Header from '../../components/Header/Header'     
import ExploreMenu from '../../components/ExploreMenu/ExploreMenu'
import FoodDisplay from '../../components/FoodDisplay/FoodDisplay'


const Home = () => {
const [category,setCategorys] = useState("ALL");



  return (
    <div>
        <Header />
        <ExploreMenu category={category} setCategorys={setCategorys}/>
        <FoodDisplay category={category}/>
      
    </div>
  )
}

export default Home
