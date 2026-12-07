/*
  Option lists for the authority form's three selects. Neither the Figma
  file nor content.json has them, so these are placeholder values a real
  CMS would replace. Keyed by the field's `name` in content.json.
*/
export const selectOptions: Record<string, string[]> = {
  companyType: [
    "Freight broker",
    "Carrier",
    "Shipper",
    "Freight forwarder",
    "Third-party logistics (3PL)",
    "Other",
  ],
  state: [
    "Alabama", "Alaska", "Arizona", "Arkansas", "California", "Colorado",
    "Connecticut", "Delaware", "District of Columbia", "Florida", "Georgia",
    "Hawaii", "Idaho", "Illinois", "Indiana", "Iowa", "Kansas", "Kentucky",
    "Louisiana", "Maine", "Maryland", "Massachusetts", "Michigan",
    "Minnesota", "Mississippi", "Missouri", "Montana", "Nebraska", "Nevada",
    "New Hampshire", "New Jersey", "New Mexico", "New York",
    "North Carolina", "North Dakota", "Ohio", "Oklahoma", "Oregon",
    "Pennsylvania", "Rhode Island", "South Carolina", "South Dakota",
    "Tennessee", "Texas", "Utah", "Vermont", "Virginia", "Washington",
    "West Virginia", "Wisconsin", "Wyoming",
  ],
  transportationRole: [
    "Owner or operator",
    "Dispatcher",
    "Broker agent",
    "Operations manager",
    "Executive",
    "Other",
  ],
};
