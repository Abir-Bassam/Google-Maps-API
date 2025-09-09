function initMap() {
    var location = { lat: 31.7683, lng: 35.2137 }; // Coordinates for Jerusalem
    //location عشان اخزن الإحداثيات الجغرافية (خط العرض والطول) لمكان معين على الخريطة، وفي هذا المثال الإحداثيات هي للقدس.
    var map = new google.maps.Map(document.getElementById('map'), {
    //document.getElementById('map')  الخريطة ستظهر داخل العنصر الذي يملك الـ ID المسمى "map"
      zoom: 8, // يحدد مستوى التكبير على الخريطة، حيث الرقم الأكبر يعني تكبير أكبر
      center: location // يحدد المكان الذي سيكون مركز الخريطة عند التحميل. 
    });
    var marker = new google.maps.Marker({  // الماركر هذا هو الكود الذي يقوم بإضافة مؤشر ماركر على الخريطة في المكان المحدد من خلال اللوكيشن
      position: location,
      map: map
    });
  }
  