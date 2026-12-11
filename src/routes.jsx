import { createRoutesFromElements, Route } from "react-router-dom"
import Root from "./components/Root"
import LoginPage from "./pages/LoginPage"
import SignUpPage from "./pages/SignUpPage"
import { ProtectedRoute } from "./components/ProtectedRoute"
import MessagesPage from "./pages/MessagesPage"
import ConversationPage from "./pages/ConversationPage"
import { ComposeMessage } from "./components/ComposeMessage"

export const routerElements = createRoutesFromElements(
  <Route path='/' element={<Root />}>
      <Route path='login' element={<LoginPage />} />
      <Route path='signup' element={<SignUpPage />} />
      <Route element={<ProtectedRoute />} >
        <Route path='messages' element={<MessagesPage />} />
        <Route path='convo/:userId' element={<ConversationPage />} >
          <Route element={<ComposeMessage />} />
        </Route>
      </Route>
  </Route>
)