import { Fragment, useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import { onAuthStateChanged } from 'firebase/auth';
import { useAppSelector, useAppDispatch } from '~/store/hook';
// import { useActor } from '@xstate/react';

import HCLoading from '~/components/Loading';
import AuthService from '~/services/auth';
import { resetUser } from '~/store/features/user';

// import { GlobalStateContext } from '~/state/provider';

const App = () => {
  const dispatch = useAppDispatch();
  const isShowLoading = useAppSelector((state) => state.loading.isShow);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(AuthService.auth, (firebaseUser) => {
      if (!firebaseUser) dispatch(resetUser());
    });
    return unsubscribe;
  }, [dispatch]);
  // const globalServices = useContext(GlobalStateContext);
  // const [state] = useActor(globalServices.service);
  // const isLoading = useSelector(globalServices.service, (state) => state.context.isLoading);

  return (
    <Fragment>
      <Outlet />
      <HCLoading isShow={isShowLoading} />
    </Fragment>
  );
};

export default App;
