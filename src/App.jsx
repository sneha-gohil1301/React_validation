import Sidebar from "./components/Sidebar";
import FormValidation from "./components/FormValidation";
import Footer from "./components/Footer";

const App = () => {
  return (
    <div className="flex bg-gray-100 min-h-screen">
      <Sidebar />

      <div className="flex-1 p-8">
        <FormValidation />
        <Footer />
      </div>
    </div>
  );
};

export default App;
