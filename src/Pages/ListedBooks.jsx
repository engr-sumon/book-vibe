
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';

const ListedBooks = () => {
    return (

        
  <Tabs>
    <div className='bg-gray-100 text-center py-8 rounded-2xl mb-4'>
        <h1 className='font-bold text-3xl'>Books</h1>
    </div>
    <TabList>
      <Tab>Title 1</Tab>
      <Tab>Title 2</Tab>
    </TabList>

    <TabPanel>
      <h2>Any content 1</h2>
    </TabPanel>
    <TabPanel>
      <h2>Any content 2</h2>
    </TabPanel>
  </Tabs>
    );
};

export default ListedBooks;