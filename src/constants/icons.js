import {
    BsCheckCircle,
    BsCurrencyDollar,
    BsPlus,
    BsFillCaretDownFill,
    BsGear,
    BsArrowUpShort,
    BsArrowDownShort,
    BsCaretDown,
    BsCaretDownFill,
    BsCaretUp,
    BsCaretUpFill,
    BsGrid,
    BsClock,
    BsThreeDots,
    BsCheck2,
    BsMap,
    BsKey,
    BsArrowsAngleExpand,
    BsBell,
    BsArrowLeftShort,
    BsArrowRightShort,
    BsTrashFill,
    BsChevronLeft,
    BsChevronRight,
    BsArrowsAngleContract,
    BsChevronUp,
    BsChevronDown,
    BsDownload,
  } from "react-icons/bs";
  import {
    AiOutlineCalendar,
    AiOutlineEyeInvisible,
    AiOutlineInfoCircle,
    AiOutlineMail,
    AiOutlineMenuFold,
    AiOutlineUser,
    AiOutlineCloseCircle
  } from "react-icons/ai";
  import {
    FiUserPlus,
    FiMenu,
    FiUsers,
    FiMoon,
    FiSun,
    FiLogOut,
    FiLock,
    FiSearch,
    FiExternalLink,
  } from "react-icons/fi";
  import {
    BiCopyAlt,
    BiImageAdd,
    BiRefresh,
    BiLink
  } from "react-icons/bi";
  import {
    MdOutlineVerified,
    MdOutlineSaveAlt,
    MdLocationOn,
    MdModeEdit,
    MdEmail,
    MdPhone
  } from "react-icons/md";
  import {
    FaEnvelope,
    FaEye,
    FaHeart,
    FaLock,
    FaLongArrowAltDown,
    FaLongArrowAltUp,
    FaPenNib,
    FaPhoneAlt,
    FaRegMoneyBillAlt,
    FaPaperPlane
  } from "react-icons/fa";
  import { IoIosLink } from "react-icons/io";
  import { SlPicture } from "react-icons/sl";
  import { GrGroup, GrUserAdmin } from "react-icons/gr";
  import { IoCloseSharp, IoEyeOutline, IoPerson, IoCamera, IoHeartCircleOutline, IoHeartCircle } from "react-icons/io5";
  import { TiHome } from "react-icons/ti";
  import { FaShare, FaArrowLeft } from "react-icons/fa6";
  import { RiFileCopyLine } from "react-icons/ri";

  const APP_ICONS = {
    COPY: RiFileCopyLine,
    DASHBOARD: BsGrid,
    SETTINGS: BsGear,
    EARNING_REPORTS: FaRegMoneyBillAlt,
    VERIFIED: MdOutlineVerified,
    TENANTS: GrGroup,
    ZONES: BsMap,
    ADMIN_USER: GrUserAdmin,
    ROLE: BsKey,
    EXPAND: BsArrowsAngleExpand,
    HOME:TiHome,
    CAMERA: IoCamera,
    MENU: FiMenu,
    USERS: FiUsers,
    EMAILS: AiOutlineMail,
    SHARE: FaShare,
    BIN: BsTrashFill,
    SINGLE_USER: AiOutlineUser,
    COPY: BiCopyAlt,
    LIKE:IoHeartCircleOutline,
    LIKED:IoHeartCircle,
    IMAGE_ADD: BiImageAdd,
    CALL: FaPhoneAlt,
    EMAIL: FaEnvelope,
    BELL: BsBell,
    LOCATION: MdLocationOn,
    ARROW: FaArrowLeft,
    DRAWER: AiOutlineMenuFold,
  
    WARNING: AiOutlineInfoCircle,
  
    //actions
    EDIT: MdModeEdit,
    REFRESH: BiRefresh,
    ADD: BsPlus,
    CLOSE: AiOutlineCloseCircle,
    MORE_OPTIONS: BsThreeDots,
    SEARCH: FiSearch,
    SAVE: MdOutlineSaveAlt,
    DOWNLOAD:BsDownload,
    LINK:BiLink,
    
    //PROMPT_TYPES
    PEN:FaPenNib,
    HEART:FaHeart,
  
    //Navigation Icons
    LeftChevron: BsChevronLeft,
    RightChevron: BsChevronRight,
    UpChevron: BsChevronUp,
    DownChevron: BsChevronDown,
    UpArrow: BsArrowUpShort,
    DownArrow: BsArrowDownShort,
    LeftArrow: BsArrowLeftShort,
    RightArrow: BsArrowRightShort,
    CaretDown: BsCaretDown,
    CaretDownFill: BsCaretDownFill,
    CaretUp: BsCaretUp,
    CaretUpFill: BsCaretUpFill,
    OPEN: FiExternalLink,
    LINK: IoIosLink,
    //Table Icons
    SORT_ASC: FaLongArrowAltUp,
    SORT_DESC: FaLongArrowAltDown,
  
  
    DropDownIcon: BsFillCaretDownFill,
  
    //Color Modes
    LighMode: FiSun,
    DarkMode: FiMoon,
    
  COLLAPSE: BsArrowsAngleContract,
    //Misc
    DOLLAR_SIGN: BsCurrencyDollar,
    CHECK_CIRCLED: BsCheckCircle,
    CHECK: BsCheck2,
    CLOCK: BsClock,
    PERSON_PLUS: FiUserPlus,
    LOCK: FaLock,
    LOCK_OUTLINE: FiLock,
    EYE_OFF: AiOutlineEyeInvisible,
    EYE: IoEyeOutline,
    CALENDAR: AiOutlineCalendar,
    LOGOUT: FiLogOut,
  
    //Chat
    PAPERBUTTON: FaPaperPlane,
    GALLERY: SlPicture,
    CROSS:IoCloseSharp,
  
    //Profile
    EMAIL:MdEmail,
    PHONE:MdPhone,
    PROFILE: IoPerson
  };
  
  export default APP_ICONS;
  