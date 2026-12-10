import { createRoutesFromElements, Route } from "react-router-dom"
import Root from "./components/Root"
import LoginPage from "./pages/LoginPage"
import SignUpPage from "./pages/SignUpPage"

export const routerElements = createRoutesFromElements(
  <Route path='/' element={<Root />}>
      <Route path='login' element={<LoginPage />} />
      <Route path='signup' element={<SignUpPage />} />
  </Route>
)