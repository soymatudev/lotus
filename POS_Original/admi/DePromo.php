<?php

namespace Admi;

/**
 * DePromo
 *
 * @Table(name="de_promo")
 * @Entity
 */
class DePromo
{
    public function getASClassName()
    {
        return 'Admi.DePromo';
    }

    /**
     * @var string $clave
     *
     * @Column(name="clave", type="string", length=6, nullable=false)
     * @Id
     */
    public $clave;

    /**
     * @var string $cveArt
     *
     * @Column(name="cve_art", type="string", length=30, nullable=false)
     * @Id
     */
    public $cveArt;

    /**
     * @var string $tipPro
     *
     * @Column(name="tip_pro", type="string", length=1, nullable=false)
     * @Id
     */
    public $tipPro;

    /**
     * @var string $vtaCom
     *
     * @Column(name="vta_com", type="string", length=1, nullable=false)
     * @Id
     */
    public $vtaCom;

    /**
     * @var decimal $datNum1
     *
     * @Column(name="dat_num1", type="decimal", nullable=true)
     */
    public $datNum1;

    /**
     * @var decimal $datNum2
     *
     * @Column(name="dat_num2", type="decimal", nullable=true)
     */
    public $datNum2;

    /**
     * @var decimal $datNum3
     *
     * @Column(name="dat_num3", type="decimal", nullable=true)
     */
    public $datNum3;

    /**
     * @var decimal $datNum4
     *
     * @Column(name="dat_num4", type="decimal", nullable=true)
     */
    public $datNum4;

    /**
     * @var decimal $datNum5
     *
     * @Column(name="dat_num5", type="decimal", nullable=true)
     */
    public $datNum5;

    /**
     * @var string $datCar1
     *
     * @Column(name="dat_car1", type="string", length=30, nullable=true)
     */
    public $datCar1;

    /**
     * @var string $datCar2
     *
     * @Column(name="dat_car2", type="string", length=30, nullable=true)
     */
    public $datCar2;

    /**
     * @var string $datCar3
     *
     * @Column(name="dat_car3", type="string", length=30, nullable=true)
     */
    public $datCar3;

    /**
     * @var string $datCar4
     *
     * @Column(name="dat_car4", type="string", length=30, nullable=true)
     */
    public $datCar4;

    /**
     * @var string $datCar5
     *
     * @Column(name="dat_car5", type="string", length=30, nullable=true)
     */
    public $datCar5;


    /**
     * Set clave
     *
     * @param string $clave
     */
    public function setClave($clave)
    {
        $this->clave = $clave;
    }

    /**
     * Get clave
     *
     * @return string $clave
     */
    public function getClave()
    {
        return $this->clave;
    }

    /**
     * Set cveArt
     *
     * @param string $cveArt
     */
    public function setCveArt($cveArt)
    {
        $this->cveArt = $cveArt;
    }

    /**
     * Get cveArt
     *
     * @return string $cveArt
     */
    public function getCveArt()
    {
        return $this->cveArt;
    }

    /**
     * Set tipPro
     *
     * @param string $tipPro
     */
    public function setTipPro($tipPro)
    {
        $this->tipPro = $tipPro;
    }

    /**
     * Get tipPro
     *
     * @return string $tipPro
     */
    public function getTipPro()
    {
        return $this->tipPro;
    }

    /**
     * Set vtaCom
     *
     * @param string $vtaCom
     */
    public function setVtaCom($vtaCom)
    {
        $this->vtaCom = $vtaCom;
    }

    /**
     * Get vtaCom
     *
     * @return string $vtaCom
     */
    public function getVtaCom()
    {
        return $this->vtaCom;
    }

    /**
     * Set datNum1
     *
     * @param decimal $datNum1
     */
    public function setDatNum1($datNum1)
    {
        $this->datNum1 = $datNum1;
    }

    /**
     * Get datNum1
     *
     * @return decimal $datNum1
     */
    public function getDatNum1()
    {
        return $this->datNum1;
    }

    /**
     * Set datNum2
     *
     * @param decimal $datNum2
     */
    public function setDatNum2($datNum2)
    {
        $this->datNum2 = $datNum2;
    }

    /**
     * Get datNum2
     *
     * @return decimal $datNum2
     */
    public function getDatNum2()
    {
        return $this->datNum2;
    }

    /**
     * Set datNum3
     *
     * @param decimal $datNum3
     */
    public function setDatNum3($datNum3)
    {
        $this->datNum3 = $datNum3;
    }

    /**
     * Get datNum3
     *
     * @return decimal $datNum3
     */
    public function getDatNum3()
    {
        return $this->datNum3;
    }

    /**
     * Set datNum4
     *
     * @param decimal $datNum4
     */
    public function setDatNum4($datNum4)
    {
        $this->datNum4 = $datNum4;
    }

    /**
     * Get datNum4
     *
     * @return decimal $datNum4
     */
    public function getDatNum4()
    {
        return $this->datNum4;
    }

    /**
     * Set datNum5
     *
     * @param decimal $datNum5
     */
    public function setDatNum5($datNum5)
    {
        $this->datNum5 = $datNum5;
    }

    /**
     * Get datNum5
     *
     * @return decimal $datNum5
     */
    public function getDatNum5()
    {
        return $this->datNum5;
    }

    /**
     * Set datCar1
     *
     * @param string $datCar1
     */
    public function setDatCar1($datCar1)
    {
        $this->datCar1 = $datCar1;
    }

    /**
     * Get datCar1
     *
     * @return string $datCar1
     */
    public function getDatCar1()
    {
        return $this->datCar1;
    }

    /**
     * Set datCar2
     *
     * @param string $datCar2
     */
    public function setDatCar2($datCar2)
    {
        $this->datCar2 = $datCar2;
    }

    /**
     * Get datCar2
     *
     * @return string $datCar2
     */
    public function getDatCar2()
    {
        return $this->datCar2;
    }

    /**
     * Set datCar3
     *
     * @param string $datCar3
     */
    public function setDatCar3($datCar3)
    {
        $this->datCar3 = $datCar3;
    }

    /**
     * Get datCar3
     *
     * @return string $datCar3
     */
    public function getDatCar3()
    {
        return $this->datCar3;
    }

    /**
     * Set datCar4
     *
     * @param string $datCar4
     */
    public function setDatCar4($datCar4)
    {
        $this->datCar4 = $datCar4;
    }

    /**
     * Get datCar4
     *
     * @return string $datCar4
     */
    public function getDatCar4()
    {
        return $this->datCar4;
    }

    /**
     * Set datCar5
     *
     * @param string $datCar5
     */
    public function setDatCar5($datCar5)
    {
        $this->datCar5 = $datCar5;
    }

    /**
     * Get datCar5
     *
     * @return string $datCar5
     */
    public function getDatCar5()
    {
        return $this->datCar5;
    }
}