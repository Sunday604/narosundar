const FooterContact = ({ icon }) => {
  return (
    <div>
    <span className="block mb-2">{icon}</span>
    <h2 className="upercase font-bold text-[20px] ">contactinfo</h2>
    <a href="tell:9134737000" className="block text-gray-500" >913-473-7000 </a>
    <a href="mailto:contact@cakeshop.com" className="block text-gray-500"
    >contact@cakeshop.com</a>
    </div>
  )
}
export default FooterContact