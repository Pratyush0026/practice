import React, { useState } from "react";
import ClassComponent from "./components/classComponent";
import FunctionalComponent from "./components/FunctionalComponent";
import Counter from "./components/Counter";
import Props from "./components/Props";
import UseEffect from "./components/UseEffect";
import FetchData from "./components/FetchData";
import Citizens from "./context/Citizens";
import hello from "./higherOrderComp/Hello";
import WithLogger from "./higherOrderComp/WithLogger";
import UseMemoHook from "./UseMemo/UseMemoHook";
import UseCallBack from "./UseCallbackHook/UseCallBack";
import UseRef from "./UseRefHook/UseRef";
import ContolUncontrolled from "./contol_uncontrolled/ContolUncontrolled";
import PureComponent from "./PureComponent/PureComponent";
import Modal from "./ReactPortal/Modal";
import { Suspense, lazy } from "react";
import { Route, BrowserRouter, Link, Routes } from "react-router-dom";
import ReactMemo from "./ReactMemo/ReactMemo";
import Form from "./Form/Form";

const HelloWithLogger = WithLogger(hello);

const LazyComponent = lazy(() => import("./ReactSuspense/LazyComponent"));

const Home = lazy(() => import("./Home"));
const About = lazy(() => import("./About"));

const App = () => {
  const first_name = "pratyush";

  const [showModal, setShowModal] = useState(false);

  return (
    <BrowserRouter>
      <div>
        <h1>Hi, my name is {first_name}</h1>

        <h2>{5 + 6}</h2>

        <ClassComponent name="pratyush" />
        <FunctionalComponent name="pratyush" />
        <Counter />
        <Props name="pratyush" age="23" gender="male" />
        <Props name="lala" age="33" gender="female" />
        <UseEffect />
        <FetchData />
        <Citizens />

        <HelloWithLogger name="pratyush" />
        <UseMemoHook />
        <UseCallBack />
        <UseRef />
        <ContolUncontrolled />
        <PureComponent />

        <div>
          <div>
            <h1>React Portal Example</h1>
            <button onClick={() => setShowModal(true)}>Open Modal</button>

            {showModal && <Modal onClose={() => setShowModal(false)} />}
          </div>
        </div>

        <div>
          <h1>Main App Component</h1>
          <Suspense fallback={<div>Loading....</div>}>
            <LazyComponent />
          </Suspense>
        </div>

        <nav>
          <Link to={"/"}>Home</Link>
          <Link to={"/about"}>About</Link>
        </nav>

        <Suspense fallback={<div>Loading...</div>}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </Suspense>

        <ReactMemo/>
        <Form/>
      </div>
    </BrowserRouter>
  );
};

export default App;
