import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  
  return (
   <>
   <h1>Happy Restaurant</h1>
   <ul>
    <li><a href="#DosaId">Dosa</a></li>
    <li><a href="#PooriId">Poori</a></li>
    <li><a href="#EggFriedRiceId">EggFriedRice</a> </li>
    <li><a href="#GheeRiceId">GheeRice</a></li>
   </ul>
   <h1>Food Price</h1>
   <table border="2">
    <thead>
      <th>Item</th>
      <th>Budget</th>
    </thead>
    <tbody>
      <td>Dosa</td>
      <td>50-150</td>
    </tbody>
    <tbody>
      <td>Poori</td>
      <td>80-100</td>
    </tbody>
    <tbody>
      <td>EggFriedRice</td>
      <td>120-250</td>
    </tbody>
    <tbody>
      <td>GheeRice</td>
      <td>100-220</td>
    </tbody>
   </table> <br />
   <h1> Feedback Form</h1>
   <form action="" method="post">
    <label htmlFor="NameId">Name</label>
    <input type="text" id="NameId"/> <br /> <br />

    <label htmlFor="EmailId">Email</label>
    <input type="email" id="EmailId"/><br /> <br />

    <label htmlFor="">Food quality</label><br />

    <label htmlFor="AmazingId">Amazing</label>
    <input type="radio" name="Food quality" id="AmazingId" value="Amazing"/>

    <label htmlFor="GoodId">Good</label>
    <input type="radio" name="Food quality" id="GoodId" value="Good"/>

    <label htmlFor="DecentId">Decent</label>
    <input type="radio" name="Food quality" id="DecentId" value="Decent"/>

    <label htmlFor="DisappointedId">Disappointed</label>
    <input type="radio" name="Food quality" id="DisappointedId" value="Disappointed"/>

   </form>

   <div id="DosaId">
    <h1>Dosa</h1>
    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolores quia blanditiis 
      numquam temporibus veritatis similique, dicta saepe unde neque ad expedita pariatur 
      repellendus consequatur facilis quas praesentium possimus maxime voluptatem! <br />
      Lorem ipsum dolor sit amet consectetur adipisicing elit. Natus sed quis exercitationem,
       eum corrupti non excepturi deserunt illum itaque quam repellendus rem voluptatibus 
       quos voluptates in nam, voluptatum ullam? Distinctio! <br /> <br />
       <img src="public/dosa.png" alt="" width={350}/><br /><br />
      Lorem, ipsum dolor sit amet consectetur adipisicing elit. Harum recusandae, 
        quis natus repellendus in ex. Magni officia molestias magnam accusantium ipsum
         soluta sit pariatur aperiam veritatis sunt, doloremque quasi odio. <br />
         Lorem ipsum dolor sit, amet consectetur adipisicing elit. Reprehenderit voluptas beatae rerum 
         exercitationem ad aspernatur ex voluptatibus suscipit, quidem tenetur dicta illum explicabo dolorem
          accusamus dolorum perferendis amet? Sint, quo!
         </p>
   </div>

   
   <div id="PooriId">
    <h1>Poori</h1>
    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolores quia blanditiis 
      numquam temporibus veritatis similique, dicta saepe unde neque ad expedita pariatur 
      repellendus consequatur facilis quas praesentium possimus maxime voluptatem! <br />
      Lorem ipsum dolor sit amet consectetur adipisicing elit. Natus sed quis exercitationem,
       eum corrupti non excepturi deserunt illum itaque quam repellendus rem voluptatibus 
       quos voluptates in nam, voluptatum ullam? Distinctio! <br /> <br />
       <img src="public/poori.png" alt=""  width={350}/><br /> <br />
      Lorem, ipsum dolor sit amet consectetur adipisicing elit. Harum recusandae, 
        quis natus repellendus in ex. Magni officia molestias magnam accusantium ipsum
         soluta sit pariatur aperiam veritatis sunt, doloremque quasi odio. <br />
         Lorem ipsum dolor sit amet consectetur adipisicing elit. Exercitationem commodi
          inventore blanditiis rerum dicta architecto, laboriosam deserunt nisi officia 
          a repellendus quo, beatae perferendis distinctio saepe? Harum iusto architecto molestiae!
         </p>
   </div>

   
   <div id="EggFriedRiceId">
    <h1>EggFriedRice</h1>
    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolores quia blanditiis 
      numquam temporibus veritatis similique, dicta saepe unde neque ad expedita pariatur 
      repellendus consequatur facilis quas praesentium possimus maxime voluptatem! <br />
      Lorem ipsum dolor sit amet consectetur adipisicing elit. Natus sed quis exercitationem,
       eum corrupti non excepturi deserunt illum itaque quam repellendus rem voluptatibus 
       quos voluptates in nam, voluptatum ullam? Distinctio! <br /> <br />

       <img src="public/eggfriedrice.png" alt="" width={350} /> <br /> <br />

      Lorem, ipsum dolor sit amet consectetur adipisicing elit. Harum recusandae, 
        quis natus repellendus in ex. Magni officia molestias magnam accusantium ipsum
         soluta sit pariatur aperiam veritatis sunt, doloremque quasi odio. <br />
         Lorem ipsum dolor sit amet consectetur adipisicing elit. Iure, alias dicta praesentium quasi doloribus 
         debitis impedit veniam, iste quaerat neque voluptatum. Earum excepturi, obcaecati recusandae
          dicta placeat vel beatae odio!
         </p>
   </div>

   
   <div id="GheeRiceId">
    <h1>GheeRice</h1>
    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolores quia blanditiis 
      numquam temporibus veritatis similique, dicta saepe unde neque ad expedita pariatur 
      repellendus consequatur facilis quas praesentium possimus maxime voluptatem! <br />
      Lorem ipsum dolor sit amet consectetur adipisicing elit. Natus sed quis exercitationem,
       eum corrupti non excepturi deserunt illum itaque quam repellendus rem voluptatibus 
       quos voluptates in nam, voluptatum ullam? Distinctio! <br />  <br />

       <img src="public/gheerice.png" alt="" width={350} /> <br /> <br />

      Lorem, ipsum dolor sit amet consectetur adipisicing elit. Harum recusandae,
        quis natus repellendus in ex. Magni officia molestias magnam accusantium ipsum
         soluta sit pariatur aperiam veritatis sunt, doloremque quasi odio. <br />
         Lorem ipsum dolor sit amet consectetur adipisicing elit. Facere eligendi 
         aliquid, eaque tempora ut id ex minima similique! Delectus veniam deleniti 
         corporis perferendis corrupti neque at et nisi illo officia?
         </p>
   </div>
   </>
  )
}

export default App
