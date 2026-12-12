// The page's only toast outlet; any island can call toast() from react-hot-toast.
import { Toaster } from 'react-hot-toast';

const AppToaster = () => <Toaster position="top-right" />;

export default AppToaster;
