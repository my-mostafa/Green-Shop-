import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const data = [
    {
    title: "In elementum est a ante sodales iaculis.",
    content:
    "Morbi porttitor ligula in nunc varius sagittis. Proin dui nisi, laoreet ut tempor ac, cursus vitae eros. Cras quis ultricies elit. Proin ac lectus arcu. Maecenas aliquet vel tellus at accumsan. Donec a eros non massa vulputate ornare. Vivamus ornare commodo ante, at commodo felis congue vitae. Donec id magna sit amet justo vulputate aliquam a nec ipsum. Sed ac augue at sapien tristique cursus non non libero.",
    },
    {
    title: "Etiam lobortis massa eu nibh tempor elementum.",
    content:
    "Praesent vel tortor facilisis, convallis elit sit amet, efficitur sem. Integer malesuada erat non nisl aliquet, vitae consequat purus suscipit. In pulvinar, lacus sit amet gravida fermentum, ligula turpis posuere justo, sit amet iaculis risus enim sed nisl. Suspendisse potenti. Vivamus feugiat felis eget felis malesuada, sed tincidunt sem aliquam.",
    },
    {
    title: "In elementum est a ante sodales iaculis.",
    content:
    "Sed dignissim magna nec urna lacinia, vitae fermentum justo facilisis. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Quisque dignissim ex in erat interdum porta. Nulla facilisi. Aenean at varius libero. Maecenas sed elit dignissim, posuere sapien sit amet, hendrerit augue.",
    },
    {
    title: "Aenean quis quam nec lacus semper dignissim.",
    content:
    "Curabitur dapibus nunc sit amet nibh cursus, vitae aliquam elit sagittis. Ut sit amet quam eu est hendrerit tincidunt vitae nec sem. Pellentesque in nulla nec lacus ultricies egestas. Cras vulputate, ipsum a suscipit egestas, sapien lacus imperdiet nunc, vel volutpat nunc leo sed justo. Proin porta, sem sed dictum fringilla, velit erat posuere lacus, non tincidunt lectus justo id augue.",
    },
    {
    title: "Nulla tincidunt eros id tempus accumsan.",
    content:
    "Donec vehicula leo non est luctus, sed hendrerit mauris volutpat. Suspendisse potenti. Mauris non facilisis lacus, vitae fringilla orci. Aenean bibendum, purus ac ullamcorper varius, augue mi condimentum ligula, sed dignissim nibh velit sit amet massa. Fusce nec viverra ligula. Sed sed finibus erat. Integer ut accumsan tortor, in viverra mauris.",
    },
    ];

const FAQsmain = () => {

    const [openIndex, setOpenIndex] = useState(0);

const toggleAccordion = (index) => {
setOpenIndex(openIndex === index ? null : index);
};
  return (
    <div className="flex ms-[240px] mt-[80px] w-[1520px] mx-auto">
     
     <div className="w-[648px] h-[592px] p-6 mx-auto">

     <h1 className="text-[48px] mt-[100px] font-semibold text-gray-900 leading-tight mb-8">
Welcome, Let’s Talk About Our Ecobazar
</h1>
{/* Accordion */}
<div className="space-y-4">
{data.map((item, index) => {
const isOpen = openIndex === index;
return (
<div
key={index}
className={`rounded-lg border mb-3 transition-all overflow-hidden ${
isOpen
? "border-[#84D187] bg-white"
: "border-transparent bg-gray-100"
}`}
>
<button
className={`w-full flex justify-between items-center px-4 py-2  text-left text-[16px] font-medium transition-colors ${
isOpen ? "text-[#2C742F] border-b mb-3 border-[#84D187] " : "text-gray-900"
}`}
onClick={() => toggleAccordion(index)}
>
{item.title}

<motion.div
animate={{ rotate: isOpen ? 45 : 0 }}
transition={{ duration: 0.3 }}
>
<svg
width="32"
height="32"
viewBox="0 0 32 32"
fill="none"
xmlns="http://www.w3.org/2000/svg"
>
<rect
width="32"
height="32"
rx="16"
fill={isOpen ? "#F5F5F5" : "white"}
/>
<path
d="M12.0001 16H20.0001M16.0001 12V20V12Z"
stroke="#1A1A1A"
strokeWidth="1.5"
strokeLinecap="round"
strokeLinejoin="round"
/>
</svg>
</motion.div>
</button>

<AnimatePresence initial={false}>
{isOpen && item.content && (
<motion.div
key="content"
initial={{ height: 0, opacity: 0 }}
animate={{ height: "auto", opacity: 1 }}
exit={{ height: 0, opacity: 0 }}
transition={{ duration: 0.3, ease: "easeInOut" }}
className="overflow-hidden"
>
<div className="px-4 pb-4 text-[14px] font-normal text-gray-600">
{item.content}
</div>
</motion.div>
)}
</AnimatePresence>
</div>
);
})}
</div>
</div>
     
     
     
     
     
     <div>
        <img className="w-[741px] h-[808px]" src="../../../public/images/faqsimg.png" alt="faqsimg" />
     </div>



    </div>
  );
};

export default FAQsmain;
