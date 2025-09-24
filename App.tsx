import React, {FC} from 'react';
import Routes from './app/navigation/Routes';
import {Provider} from 'react-redux';
import {store} from './app/redux/store';
import {ThemeProvider} from './app/theme/ThemeContext';

const App: FC = () => (
  <Provider store={store}>
    <ThemeProvider>
      <Routes />
    </ThemeProvider>
  </Provider>
);

export default App;
