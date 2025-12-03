import './FollowInstagram.css'
const FollowInstagram = () => {
  return (
    <div>
      <div className="w-full max-w-[1320px] mx-auto">
      <div className="flex items-center justify-center mb-[32px]">
      <h2 className="font-poppins font-semibold text-gray-900 text-[32px]">
        Follow us on Instagram
      </h2>
    </div>
    <div className="FollowInsta flex gap-6 mb-[60px]">
  <div className="followimgwrapper">
    <img src="../../../public/images/Instagram Post.png" alt="image1" />
    <div className="followoverlay">
      <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer">
        <img src="../../../public/images/Icons.png" alt="instagram icon" className="followicon" />
      </a>
    </div>
  </div>

  <div className="followimgwrapper">
    <img src="../../../public/images/Instagram Post(1).png" alt="image2" />
    <div className="followoverlay">
      <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer">
        <img src="../../../public/images/Icons.png" alt="instagram icon" className="followicon" />
      </a>
    </div>
  </div>

  <div className="followimgwrapper">
    <img src="../../../public/images/Instagram Post(2).png" alt="image3" />
    <div className="followoverlay">
      <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer">
        <img src="../../../public/images/Icons.png" alt="instagram icon" className="followicon" />
      </a>
    </div>
  </div>

  <div className="followimgwrapper">
    <img src="../../../public/images/Instagram Post(3).png" alt="image4" />
    <div className="followoverlay">
      <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer">
        <img src="../../../public/images/Icons.png" alt="instagram icon" className="followicon" />
      </a>
    </div>
  </div>

  <div className="followimgwrapper">
    <img src="../../../public/images/Instagram Post(4).png" alt="image5" />
    <div className="followoverlay">
      <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer">
        <img src="../../../public/images/Icons.png" alt="instagram icon" className="followicon" />
      </a>
    </div>
  </div>

  <div className="followimgwrapper">
    <img src="../../../public/images/Instagram Post(5).png" alt="image6" />
    <div className="followoverlay">
      <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer">
        <img src="../../../public/images/Icons.png" alt="instagram icon" className="followicon" />
      </a>
    </div>
  </div>
</div>

      </div>
    </div>
  );
};

export default FollowInstagram;
