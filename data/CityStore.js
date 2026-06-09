let cityData = {
  cityName: 'Bangkok',
  latitude: 13.7563,
  longitude: 100.5018,
  country: 'Thailand',
};

export const setCityData = (newData) => {
  cityData = { ...cityData, ...newData };
};

export { cityData };