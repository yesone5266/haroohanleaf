const PLANT_NAME_MAP = {
  daisy: '데이지', tulip: '튤립', sunflower: '해바라기', rose: '장미',
  lavender: '라벤더', monkey_tail_cactus: '원숭이 꼬리선인장', hibiscus: '히비스커스',
  lily: '백합', aloe: '알로에', lily_of_the_valley: '은방울 꽃'
};

// 키우는 식물의 단계에 맞는 그림과 이름
function getPlantView(plant) {
  if (plant.stage === 'seed') return { image: 'seed', name: '씨앗' };
  if (plant.stage === 'sprout') return { image: 'sprout', name: '새싹' };
  return { image: plant.plant_type, name: PLANT_NAME_MAP[plant.plant_type] };
}
