import Box from './Box.jsx';
import Display from "./Display.jsx";
import Button from "./Button.jsx";
import Digit from "./Digit.jsx";
import { useState } from 'react';



const App = () => {

const [value, setValue] = useState('0');

  return (
    <>
    <Box>
      
        <Display>
             <Digit digit={value}/>
        </Display>
     </Box>
    <Box
      display='grid'
      columns='grid-cols-4'
      gap='gap-2'
      padding='py-3'
      >
      

      <Button type='(' backgroundColor='bg-gray-700' hover='hover:bg-gray-600' setValue={setValue}/>
      <Button type=')' backgroundColor='bg-gray-700' hover='hover:bg-gray-600'setValue={setValue}/>
      <Button type='%' backgroundColor='bg-gray-700' hover='hover:bg-gray-600'setValue={setValue}/>
      <Button type='AC' backgroundColor='bg-gray-700'hover='hover:bg-gray-600'setValue={setValue}/>
      <Button type='7' backgroundColor='bg-gray-700' hover='hover:bg-gray-600'setValue={setValue}/>
      <Button type='8' backgroundColor='bg-gray-700' hover='hover:bg-gray-600'setValue={setValue}/>
      <Button type='9' backgroundColor='bg-gray-700' hover='hover:bg-gray-600'setValue={setValue}/>
      <Button type='/' backgroundColor='bg-gray-700' hover='hover:bg-gray-600'setValue={setValue}/>
      <Button type='4' backgroundColor='bg-gray-700' hover='hover:bg-gray-600'setValue={setValue}/>
      <Button type='5' backgroundColor='bg-gray-700' hover='hover:bg-gray-600'setValue={setValue}/>
      <Button type='6' backgroundColor='bg-gray-700' hover='hover:bg-gray-600'setValue={setValue}/>
      <Button type='*' backgroundColor='bg-gray-700' hover='hover:bg-gray-600'setValue={setValue}/>
      <Button type='1' backgroundColor='bg-gray-700' hover='hover:bg-gray-600'setValue={setValue}/>
      <Button type='2' backgroundColor='bg-gray-700' hover='hover:bg-gray-600'setValue={setValue}/>
      <Button type='3' backgroundColor='bg-gray-700' hover='hover:bg-gray-600'setValue={setValue}/>
      <Button type='-' backgroundColor='bg-gray-700' hover='hover:bg-gray-600'setValue={setValue}/>
      <Button type='.' backgroundColor='bg-gray-700' hover='hover:bg-gray-600'setValue={setValue}/>
      <Button type='0' backgroundColor='bg-gray-700' hover='hover:bg-gray-600'setValue={setValue}/>
      <Button type='=' backgroundColor='bg-indigo-700' hover='hover:bg-indigo-600'setValue={setValue}/>
      <Button type='+' backgroundColor='bg-gray-700' hover='hover:bg-gray-600'setValue={setValue}/>
    </Box>
   
      

   
    
     
    </>
  );
}

export default App;
