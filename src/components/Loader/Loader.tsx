import { RingLoader } from "react-spinners";
import './Loader.scss'

export const Loader = () => {
  return (
    <div className="loader-wrapper">
      <RingLoader />
    </div>
  );
};
