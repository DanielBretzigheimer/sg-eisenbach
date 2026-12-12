import { TeamDetails } from "../TeamDetails"

export function AirRifleThree() {
  return (
    <TeamDetails
      title="Luftgewehr 3"
      members={[
        {
          name: "Karl-Heinz Raguse",
          isLeader: true,
        },
        { name: "Urban Weiß" },
        { name: "Wolfgang Heß" },
        { name: "Aaron Korn" },
      ]}
      resultLink="https://www.rwk-onlinemelder.de/online/listen/803?sel_group_id=71&sel_discipline_id=6&sel_class_id=53&showCombined=0"
    />
  )
}
