import MenuItem from "./MenuItem"

const Menu = (Items) => {
  return (
    <div>
        {Items.map((item)=>(
            <MenuItem key={item} {...item}/>
        ))}
    </div>
  )
}

export default Menu